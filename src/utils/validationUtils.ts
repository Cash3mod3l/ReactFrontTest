export const validateName = (value: string): string | undefined => {
	return value.trim() ? undefined : 'Обязательное поле'
}

export const validateIp = (value: string): string | undefined => {
	if (value.trim() === '') return 'Обязательное поле'

	const ipRegex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/
	const match = value.match(ipRegex)
	if (!match) return 'Неверный формат IP-адреса'

	const parts = match.slice(1, 5).map(Number)
	if (parts.some(part => part < 0 || part > 255)) {
		return 'Каждая часть IP должна быть от 0 до 255'
	}

	return undefined
}
