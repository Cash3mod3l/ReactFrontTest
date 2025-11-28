import React from 'react'
import './Header.css'

import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button } from '@mui/material'

export function Header(): React.ReactElement {
	return (
		<AppBar position='static' className='r-header'>
			<Toolbar>
				<Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
					Тестовый сайт
				</Typography>

				<Link to='/filter' className='r-header__link'>
					<Button color='inherit'>Фильтр</Button>
				</Link>

				<Link to='/form-workspace' className='r-header__link'>
					<Button color='inherit'>Список и добавление</Button>
				</Link>
			</Toolbar>
		</AppBar>
	)
}
