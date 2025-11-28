import type React from 'react'
import { Outlet } from 'react-router-dom'
import { useMemo } from 'react'

import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client'
import { ApolloClientContext } from '../../../context/index'

export function ApolloClientProvider(): React.ReactElement {
	const client = useMemo(() => {
		const client = new ApolloClient({
			link: new HttpLink({
				uri: 'http://localhost:8000/graphql/'
			}),
			cache: new InMemoryCache()
		})

		return client
	}, [])

	return (
		<ApolloClientContext.Provider value={{ client }}>
			<Outlet />
		</ApolloClientContext.Provider>
	)
}
