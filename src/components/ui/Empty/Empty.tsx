import type React from 'react'
import './Empty.css'

type EmptyProps = {
	className?: string
	style?: React.CSSProperties
	text?: string
}

export function Empty(props: EmptyProps): React.ReactElement {
	return (
		<div className={`empty ${props.className || ''}`} style={props.style}>
			{props.text}
		</div>
	)
}
