import { useState, useCallback, useRef } from 'react'
import type { FilterState } from '../types'

export type UseSearchWorkSpaceListResult = {
	draftFilter: FilterState
	appliedFilter: FilterState
	loading: boolean
	updateDraftField: (field: keyof FilterState, value: string) => void
	applyFilter: () => void
	reset: () => void
	listRef: React.RefObject<{
		resetPagination: () => void
		refetch: () => void
	} | null>
}

export const useSearchWorkSpaceList = (): UseSearchWorkSpaceListResult => {
	const [draftFilter, setDraftFilter] = useState<FilterState>({
		name: '',
		description: '',
		ipaddress: ''
	})

	const [appliedFilter, setAppliedFilter] = useState<FilterState>({
		name: '',
		description: '',
		ipaddress: ''
	})

	const [loading, setLoading] = useState<boolean>(false)

	const listRef = useRef<{
		resetPagination: () => void
		refetch: () => void
	} | null>(null)

	const updateDraftField = useCallback(
		(field: keyof FilterState, value: string) => {
			setDraftFilter(prev => ({ ...prev, [field]: value }))
		},
		[]
	)

	const applyFilter = useCallback(() => {
		if (
			!draftFilter.name.trim() &&
			!draftFilter.description.trim() &&
			!draftFilter.ipaddress.trim()
		) {
			return
		}

		setLoading(true)
		listRef.current?.resetPagination()
		listRef.current?.refetch()
		setAppliedFilter({ ...draftFilter })
		setLoading(false)
	}, [draftFilter])

	const reset = useCallback(() => {
		if (
			!draftFilter.name.trim() &&
			!draftFilter.description.trim() &&
			!draftFilter.ipaddress.trim()
		) {
			return
		}

		const empty: FilterState = { name: '', description: '', ipaddress: '' }
		setDraftFilter(empty)
		setAppliedFilter(empty)
		setLoading(true)
		listRef.current?.resetPagination()
		listRef.current?.refetch()
		setLoading(false)
	}, [draftFilter])

	return {
		draftFilter,
		appliedFilter,
		loading,
		updateDraftField,
		applyFilter,
		listRef,
		reset
	}
}
