import React, { useRef } from 'react'
import './FormWorkSpace.css'

import { useFormWorkSpace } from '../../../hooks/useFormWorkSpace'

import { WorkSpaceList } from '../../lists/WorkSpaceList/WorkSpaceList'
import { NotificationBanner } from '../../ui/NotificationBanner/NotificationBanner'
import {
	FormGroup,
	TextField,
	FormControlLabel,
	Checkbox,
	Button,
	Box,
	CircularProgress
} from '@mui/material'

export function FormWorkSpace(): React.ReactElement {
	const {
		formData,
		errors,
		loading: isCreating,
		success: createSuccess,
		error: createErrorMessage,
		data,
		updateField,
		toggleIpEnabled,
		submit,
		reset
	} = useFormWorkSpace()

	const listRef = useRef<{ resetPagination: () => void; refetch: () => void }>(
		null
	)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		const result = await submit()
		if (result) {
			listRef.current?.refetch()
			listRef.current?.resetPagination()
		}
	}

	return (
		<>
			<FormGroup className='form-work-space'>
				<TextField
					label='Наименование'
					variant='outlined'
					value={formData.name}
					onChange={e => updateField('name', e.target.value)}
					error={!!errors.name}
					helperText={errors.name}
					required
				/>

				<TextField
					label='Описание'
					variant='outlined'
					value={formData.description}
					onChange={e => updateField('description', e.target.value)}
				/>

				<TextField
					label='IP-адрес'
					variant='outlined'
					value={formData.ipaddress}
					onChange={e => updateField('ipaddress', e.target.value)}
					error={!!errors.ip}
					helperText={errors.ip}
					disabled={!formData.ipEnabled}
					required={formData.ipEnabled}
				/>

				<FormControlLabel
					control={
						<Checkbox checked={formData.ipEnabled} onChange={toggleIpEnabled} />
					}
					label='Место с компьютером'
				/>

				<Button
					type='submit'
					variant='contained'
					onClick={handleSubmit}
					disabled={isCreating}
				>
					{isCreating ? (
						<Box display='flex' alignItems='center' gap={1}>
							<CircularProgress size={16} />
						</Box>
					) : (
						'Добавить запись'
					)}
				</Button>

				{createSuccess && data && (
					<NotificationBanner
						text={`Рабочее пространство «${data.name}» успешно добавлено`}
						severity='success'
						onClose={reset}
					/>
				)}

				{createErrorMessage && (
					<NotificationBanner
						text={createErrorMessage.message || 'Не удалось создать запись'}
						severity='error'
						autoHideDuration={5000}
						onClose={reset}
					/>
				)}
			</FormGroup>

			<WorkSpaceList ref={listRef} />
		</>
	)
}
