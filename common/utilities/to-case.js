function toCase(string, type) {
	const cases = {
		title: string.replace(/\b\w/g, char => char.toUpperCase()),
		sentence: string.charAt(0).toUpperCase() + string.slice(1).toLowerCase(),
		kebab: string.toLowerCase().replace(/\s+/g, '-')
	};

	return cases[type];
}

export default toCase;
