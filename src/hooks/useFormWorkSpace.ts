import { useCallback, useState } from 'react'
import { useApolloClientContext } from './useApolloClientContext'
import { CREATE_WORKSPACES } from '../constants/workPlaces'
import type {
	WorkSpaceFormData,
	CreateWorkSpaceInput,
	CreateWorkSpaceResponse,
	WorkSpaceNode
} from '../types'
import { validateName, validateIp } from '../utils/validationUtils'

type MutationState = {
	loading: boolean
	success: boolean
	error: Error | null
	data: WorkSpaceNode | null
}

export const useFormWorkSpace = () => {
	const [formData, setFormData] = useState<WorkSpaceFormData>({
		name: '',
		description: '',
		ipaddress: '',
		ipEnabled: false
	})

	const [errors, setErrors] = useState<{ name?: string; ip?: string }>({})

	const [mutationState, setMutationState] = useState<MutationState>({
		loading: false,
		success: false,
		error: null,
		data: null
	})

	const { client } = useApolloClientContext()

	const updateField = useCallback(
		(field: keyof WorkSpaceFormData, value: string) => {
			setFormData(prev => ({ ...prev, [field]: value }))
			setErrors(prev => ({ ...prev, [field]: undefined }))
		},
		[]
	)

	const toggleIpEnabled = useCallback(() => {
		setFormData(prev => {
			const newEnabled = !prev.ipEnabled
			if (!newEnabled) {
				setErrors(prevErr => ({ ...prevErr, ip: undefined }))
				return { ...prev, ipEnabled: newEnabled, ipaddress: '' }
			}
			return { ...prev, ipEnabled: newEnabled }
		})
	}, [])

	const resetForm = useCallback(() => {
		setFormData({
			name: '',
			description: '',
			ipaddress: '',
			ipEnabled: false
		})
		setErrors({})
	}, [])

	const resetAll = useCallback(() => {
		resetForm()
		setMutationState({
			loading: false,
			success: false,
			error: null,
			data: null
		})
	}, [resetForm])

	const submit = useCallback(async (): Promise<WorkSpaceNode | null> => {
		const nameError = validateName(formData.name)
		const ipError = formData.ipEnabled
			? validateIp(formData.ipaddress)
			: undefined

		const newErrors = { name: nameError, ip: ipError }
		setErrors(newErrors)

		if (nameError || ipError) {
			setMutationState(prev => ({ ...prev, loading: false }))
			return null
		}

		const input: CreateWorkSpaceInput = {
			name: formData.name.trim(),
			description: formData.description.trim() || null,
			ipaddress: formData.ipEnabled ? formData.ipaddress.trim() || null : null,
			type: formData.ipEnabled ? 1 : 0
		}

		setMutationState({
			loading: true,
			success: false,
			error: null,
			data: null
		})

		try {
			const response = await client.mutate<CreateWorkSpaceResponse>({
				mutation: CREATE_WORKSPACES,
				variables: input
			})

			const payload = response.data?.createWorkPlace?.workPlace
			if (!payload) {
				throw new Error('Сервер не вернул созданную запись')
			}

			setMutationState({
				loading: false,
				success: true,
				error: null,
				data: payload
			})

			resetForm()

			return payload
		} catch (error: unknown) {
			const err =
				error instanceof Error ? error : new Error('Не удалось создать запись')
			setMutationState({
				loading: false,
				success: false,
				error: err,
				data: null
			})
			return null
		}
	}, [client, formData, resetForm])

	return {
		formData,
		errors,
		...mutationState,
		updateField,
		toggleIpEnabled,
		submit,
		reset: resetAll
	}
}
