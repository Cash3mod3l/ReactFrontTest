export type WorkSpaceNode = {
	id?: string
	name?: string
	description?: string
	type?: number
	ipaddress?: string | null | ''
	ipEnabled?: boolean
}

export type WorkSpaceFormData = {
	name: string
	description: string
	ipaddress: string
	ipEnabled: boolean
}

export type WorkSpaceEdge = {
	node: WorkSpaceNode
	cursor: string
}

export type PageInfo = {
	endCursor: string | null
	hasNextPage: boolean
	hasPreviousPage: boolean
	startCursor: string | null
}

export type WorkSpacesConnection = {
	totalCount: number
	edges: WorkSpaceEdge[]
	pageInfo: PageInfo
}

export type WorkSpacesResponse = {
	workPlaces: WorkSpacesConnection
}

export type WorkspacesVariables = {
	first?: number
	after?: string
	before?: string
	last?: number
	description_Icontains?: string
	ipaddress_Icontains?: string
	name_Icontains?: string
	type?: string
}

export type WorkSpacesResult = {
	data: WorkSpaceNode[]
	error: unknown | null
	loading: boolean
}

export type FilterState = {
	name: string
	description: string
	ipaddress: string
}

export type CreateWorkSpaceInput = {
	name: string
	description?: string | null
	ipaddress?: string | null
	type: number
}

export type CreateWorkSpacePayload = {
	workPlace: WorkSpaceNode
}

export type CreateWorkSpaceResponse = {
	createWorkPlace: CreateWorkSpacePayload
}

export type Errors = {
	message: string
	location: [{ line: number; column: number }]
}

export type UseCreateWorkSpaceState = {
	loading: boolean
	success: boolean
	error: Error | null
	data: WorkSpaceNode | null
}

export type WorkSpacesState = {
	data: WorkSpaceNode[]
	totalCount: number
	loading: boolean
	creating: boolean
	error: Error | null
	lastCreateSuccess: boolean
}
