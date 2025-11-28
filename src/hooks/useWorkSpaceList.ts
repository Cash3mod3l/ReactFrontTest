import { useState, useCallback, useEffect, useRef } from 'react'
import { useApolloClientContext } from './useApolloClientContext'
import { GET_WORKSPACES } from '../constants/workPlaces'
import type {
	FilterState,
	PageInfo,
	WorkSpaceEdge,
	WorkspacesVariables,
	WorkSpacesResponse
} from '../types'
import { EMPTY_FILTER } from '../constants'

type LoadState = {
	success: boolean
	errorMessage: string | null
}

export const useWorkSpaceList = (filter?: FilterState) => {
	const { client } = useApolloClientContext()

	const [workspaces, setWorkspaces] = useState<WorkSpaceEdge[]>([])
	const [totalCount, setTotalCount] = useState(0)
	const [pageInfo, setPageInfo] = useState<PageInfo>({
		hasNextPage: false,
		hasPreviousPage: false,
		startCursor: null,
		endCursor: null
	})
	const [loading, setLoading] = useState(true)

	const [loadState, setLoadState] = useState<LoadState>({
		success: true,
		errorMessage: null
	})

	const [page, setPage] = useState(0)
	const currentPageRef = useRef(0)
	const pageInfoRef = useRef(pageInfo)
	const [rowsSelectPage, setRowsSelectPage] = useState(5)

	useEffect(() => {
		pageInfoRef.current = pageInfo
	}, [pageInfo])

	const appliedFilter = filter ?? EMPTY_FILTER

	const resetPagination = useCallback(() => {
		setPage(0)
		currentPageRef.current = 0
	}, [])

	const loadWorkspaces = useCallback(async () => {
		setLoading(true)
		setLoadState({ success: true, errorMessage: null })

		const variables: WorkspacesVariables = {
			name_Icontains: appliedFilter.name || undefined,
			description_Icontains: appliedFilter.description || undefined,
			ipaddress_Icontains: appliedFilter.ipaddress || undefined
		}

		const isNext = page > currentPageRef.current
		const isPrev = page < currentPageRef.current
		const currentInfo = pageInfoRef.current

		if (isNext) {
			variables.after = currentInfo.endCursor || ''
			variables.first = rowsSelectPage
		} else if (isPrev) {
			variables.before = currentInfo.startCursor || ''
			variables.last = rowsSelectPage
		} else {
			variables.first = rowsSelectPage
		}

		currentPageRef.current = page

		try {
			const response = await client.query<WorkSpacesResponse>({
				query: GET_WORKSPACES,
				variables,
				fetchPolicy: 'network-only'
			})

			const workPlaces = response.data?.workPlaces

			if (!workPlaces) {
				throw new Error('Сервер не вернул данные')
			}

			setWorkspaces(workPlaces.edges)
			setTotalCount(workPlaces.totalCount)
			setPageInfo(workPlaces.pageInfo)

			setLoadState({ success: true, errorMessage: null })
		} catch (error) {
			const message =
				error instanceof Error ? error.message : 'Ошибка при получении данных'
			setWorkspaces([])
			setTotalCount(0)
			setPageInfo({
				hasNextPage: false,
				hasPreviousPage: false,
				startCursor: null,
				endCursor: null
			})
			setLoadState({ success: false, errorMessage: message })
		} finally {
			setLoading(false)
		}
	}, [
		client,
		page,
		rowsSelectPage,
		appliedFilter.name,
		appliedFilter.description,
		appliedFilter.ipaddress
	])

	const refetch = useCallback(() => {
		loadWorkspaces()
	}, [loadWorkspaces])

	useEffect(() => {
		loadWorkspaces()
	}, [loadWorkspaces])

	return {
		workspaces,
		totalCount,
		loading,
		page,
		setPage,
		rowsSelectPage,
		setRowsSelectPage,
		resetPagination,
		refetch,
		success: loadState.success,
		errorMessage: loadState.errorMessage
	}
}
