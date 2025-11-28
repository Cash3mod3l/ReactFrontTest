import type React from 'react'
import { useState } from 'react'

import { Snackbar, Alert } from '@mui/material'

type Severity = 'success' | 'error' | 'warning' | 'info'

export type NotificationBannerProps = {
	text: string
	severity?: Severity
	autoHideDuration?: number
	onClose?: () => void
}

export function NotificationBanner({
	text,
	severity = 'success',
	autoHideDuration = 3000,
	onClose
}: NotificationBannerProps): React.ReactElement {
	const [open, setOpen] = useState(true)

	const handleClose = () => {
		setOpen(false)
		onClose?.()
	}

	return (
		<Snackbar
			open={open}
			autoHideDuration={autoHideDuration}
			onClose={handleClose}
			anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
		>
			<Alert
				onClose={handleClose}
				severity={severity}
				sx={{ width: '100%' }}
				icon={false}
			>
				{text}
			</Alert>
		</Snackbar>
	)
}
