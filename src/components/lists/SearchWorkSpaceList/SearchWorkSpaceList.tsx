import React from 'react'
import './SearchWorkSpaceList.css'

import { useSearchWorkSpaceList } from '../../../hooks/useSearchWorkSpaceList'

import { TextField, Button, Box, CircularProgress } from '@mui/material'
import { WorkSpaceList } from '../WorkSpaceList/WorkSpaceList'

export function SearchWorkSpaceList(): React.ReactElement {
	const {
		draftFilter,
		appliedFilter,
		loading,
		updateDraftField,
		applyFilter,
		reset,
		listRef
	} = useSearchWorkSpaceList()

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
		field: keyof typeof draftFilter
	) => {
		updateDraftField(field, e.target.value)
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		applyFilter()
	}

	return (
		<>
			<form onSubmit={handleSubmit} className='filter'>
				<TextField
					label='Наименование'
					variant='outlined'
					value={draftFilter.name}
					onChange={e => handleChange(e, 'name')}
					fullWidth
					disabled={loading}
				/>
				<TextField
					label='Описание'
					variant='outlined'
					value={draftFilter.description}
					onChange={e => handleChange(e, 'description')}
					fullWidth
					disabled={loading}
				/>
				<TextField
					label='IP-адрес'
					variant='outlined'
					value={draftFilter.ipaddress}
					onChange={e => handleChange(e, 'ipaddress')}
					fullWidth
					disabled={loading}
				/>
				<div className='filter__buttons'>
					<Button
						type='submit'
						variant='contained'
						fullWidth
						disabled={loading}
					>
						{loading ? (
							<Box
								display='flex'
								alignItems='center'
								justifyContent='center'
								gap={1}
							>
								<CircularProgress size={16} color='inherit' />
							</Box>
						) : (
							'Поиск'
						)}
					</Button>
					<Button
						type='button'
						variant='outlined'
						onClick={reset}
						fullWidth
						sx={{ mt: 1 }}
						disabled={loading}
					>
						Сбросить
					</Button>
				</div>
			</form>

			<WorkSpaceList ref={listRef} filter={appliedFilter} />
		</>
	)
}
