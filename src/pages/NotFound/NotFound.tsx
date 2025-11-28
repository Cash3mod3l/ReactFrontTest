import React from 'react'
import './NotFound.css'

export function NotFound(): React.ReactElement {
	return (
		<div className='not-found'>
			<div className='not-found__container'>
				<div className='not-found__content'>
					<h1 className='not-found__title'>Упс!</h1>
					<div className='not-found__404-text'>404</div>
					<p className='not-found__footer'>Такой страницы не существует</p>
				</div>
			</div>
		</div>
	)
}
