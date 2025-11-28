import { ApolloClientContext } from '../context'
import type { ApolloClientContextType } from '../context'
import { useContext } from 'react'

export const useApolloClientContext = () => {
	const context = useContext<ApolloClientContextType | null>(
		ApolloClientContext
	)
	if (!context) {
		throw new Error(
			'useApolloClientContext must be used within a ApolloClientContextProvider'
		)
	}
	return context
}
