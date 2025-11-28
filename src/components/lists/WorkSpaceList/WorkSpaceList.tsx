import * as React from 'react'
import { useMemo, useImperativeHandle } from 'react'

import { useWorkSpaceList } from '../../../hooks/useWorkSpaceList'
import type { FilterState } from '../../../types/index'

import { MTable } from '../../elements/MTable/MTable'
import { NotificationBanner } from '../../ui/NotificationBanner/NotificationBanner'

export const WorkSpaceList = React.forwardRef<
	{ resetPagination: () => void; refetch: () => void },
	{ filter?: FilterState }
>((props, ref) => {
	const { filter } = props

	const {
		workspaces,
		totalCount,
		loading,
		page,
		rowsSelectPage,
		setPage,
		setRowsSelectPage,
		refetch,
		resetPagination,
		errorMessage
	} = useWorkSpaceList(filter)

	useImperativeHandle(
		ref,
		() => ({
			resetPagination,
			refetch
		}),
		[resetPagination, refetch]
	)

	const tableRows = useMemo(() => {
		return workspaces.map(({ node }) => [
			node.name,
			node.description || '-',
			node.ipaddress || '-'
		])
	}, [workspaces])

	const handlePageChange = (newPage: number) => {
		setPage(newPage)
	}

	const handleRowsPerPageChange = (newRowsPerPage: number) => {
		setRowsSelectPage(newRowsPerPage)
		setPage(0)
	}

	return (
		<>
			<MTable
				headers={['Наименование', 'Описание', 'IP-адрес']}
				rows={tableRows}
				count={totalCount}
				page={page}
				loading={loading}
				rowsPerPage={rowsSelectPage}
				onPageChange={handlePageChange}
				onRowsPerPageChange={handleRowsPerPageChange}
				className='work-space-table'
			/>

			{errorMessage && (
				<NotificationBanner
					text={errorMessage}
					severity='error'
					autoHideDuration={5000}
				/>
			)}
		</>
	)
})
