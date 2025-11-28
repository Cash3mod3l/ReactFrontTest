import type React from 'react'

import { TableHead, TableRow, TableCell } from '@mui/material'

type MTableHeadProps = {
	headers: string[]
}

export function MTableHead(props: MTableHeadProps): React.ReactElement {
	return (
		<TableHead>
			<TableRow>
				{props.headers.map((header, idx) => (
					<TableCell
						key={idx}
						sx={{ fontWeight: 'bold', backgroundColor: 'grey.50' }}
					>
						{header}
					</TableCell>
				))}
			</TableRow>
		</TableHead>
	)
}
