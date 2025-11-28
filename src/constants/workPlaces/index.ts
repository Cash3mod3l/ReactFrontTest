import { gql } from '@apollo/client'

export const GET_WORKSPACES = gql`
	query WorkPlacesQuery(
		$first: Int
		$last: Int
		$after: String
		$before: String
		$name_Icontains: String
		$description_Icontains: String
		$ipaddress_Icontains: String
	) {
		workPlaces(
			first: $first
			last: $last
			after: $after
			before: $before
			name_Icontains: $name_Icontains
			description_Icontains: $description_Icontains
			ipaddress_Icontains: $ipaddress_Icontains
		) {
			totalCount
			edges {
				cursor
				node {
					id
					name
					description
					type
					ipaddress
				}
			}
			pageInfo {
				endCursor
				hasNextPage
				hasPreviousPage
				startCursor
			}
		}
	}
`

export const CREATE_WORKSPACES = gql`
	mutation CreateWorkPlace(
		$name: String!
		$description: String
		$ipaddress: String
		$type: Int!
	) {
		createWorkPlace(
			name: $name
			description: $description
			ipaddress: $ipaddress
			type: $type
		) {
			workPlace {
				id
				name
				description
				ipaddress
				type
			}
		}
	}
`
