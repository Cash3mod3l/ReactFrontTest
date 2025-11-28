import * as React from 'react'

import { Table, TableContainer, Paper, TablePagination } from '@mui/material'
import { MTableHead } from './MTableHead'
import { MTableBody } from './MTableBody'

import type { TableProps } from '@mui/material/Table'

type MTableProps = Omit<TableProps, 'headers' | 'rows'> & {
	headers: string[]
	rows: (string | number | React.ReactNode)[][]
	page: number
	rowsPerPage: number
	onPageChange: (newPage: number) => void
	onRowsPerPageChange: (newRowsPerPage: number) => void
	count: number
	loading?: boolean
}

export function MTable({
	headers,
	rows,
	page,
	rowsPerPage,
	onPageChange,
	onRowsPerPageChange,
	count,
	loading,
	...props
}: MTableProps): React.ReactElement {
	return (
		<TableContainer component={Paper} sx={{ boxShadow: 1 }}>
			<Table {...props}>
				<MTableHead headers={headers} />
				<MTableBody rows={rows} headers={headers} loading={loading} />
			</Table>
			<TablePagination
				rowsPerPageOptions={[5, 10, 25, 50]}
				component='div'
				count={count}
				rowsPerPage={rowsPerPage}
				page={page}
				onPageChange={(_, newPage) => onPageChange(newPage)}
				onRowsPerPageChange={event => {
					const value = (event.target as HTMLInputElement).value
					const num = Number(value)
					if (!isNaN(num) && num > 0) {
						onRowsPerPageChange(num)
					}
				}}
				labelRowsPerPage='Строк на странице:'
				labelDisplayedRows={({ from, to, count }) =>
					`${from}–${to} из ${count}`
				}
			/>
		</TableContainer>
	)
}
