import { ApolloClient } from '@apollo/client'
import { createContext } from 'react'

export type ApolloClientContextType = {
	client: ApolloClient
}

export const ApolloClientContext =
	createContext<ApolloClientContextType | null>(null)
