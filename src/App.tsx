import type React from 'react'

import { SearchWorkSpaceListPage } from './pages/SearchWorkSpaceListPage'
import { FormWorkSpacePage } from './pages/FormWorkSpacePage'
import { Header } from './components/layot/Header/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { NotFound } from './pages/NotFound/NotFound'
import { ApolloClientProvider } from './components/layot/ApolloClientProvider/ApolloClientProvider'

export default function App(): React.ReactElement {
	return (
		<>
			<BrowserRouter>
				<Header />

				<Routes>
					<Route path='/' element={<ApolloClientProvider />}>
						<Route index element={<SearchWorkSpaceListPage />} />
						<Route path='filter' element={<SearchWorkSpaceListPage />} />
						<Route path='form-workspace' element={<FormWorkSpacePage />} />
					</Route>

					<Route path='*' element={<NotFound />} />
				</Routes>
			</BrowserRouter>
		</>
	)
}
