import React from 'react'

import { TableBody, TableCell, TableRow, Skeleton } from '@mui/material'
import { Empty } from '../../ui/Empty/Empty'

type MTableBody = {
	rows: (string | number | React.ReactNode)[][]
	headers: string[]
	loading?: boolean
}

export function MTableBody(props: MTableBody): React.ReactElement {
	const { rows, headers, loading = false } = props

	if (loading) {
		return (
			<TableBody>
				{Array.from({ length: 5 }).map((_, rowIndex) => (
					<TableRow key={rowIndex}>
						{headers.map((_, colIndex) => (
							<TableCell key={colIndex}>
								<Skeleton variant='text' />
							</TableCell>
						))}
					</TableRow>
				))}
			</TableBody>
		)
	}

	return (
		<TableBody>
			{rows.length === 0 ? (
				<TableRow>
					<TableCell
						colSpan={headers.length}
						sx={{
							padding: 0,
							border: 'none',
							backgroundColor: 'transparent'
						}}
					>
						<Empty text='Данных нет' />
					</TableCell>
				</TableRow>
			) : (
				rows.map((row, i) => (
					<TableRow key={i} hover>
						{row.map((cell, j) => (
							<TableCell key={j}>{cell}</TableCell>
						))}
					</TableRow>
				))
			)}
		</TableBody>
	)
}
