function addFunctions(module, params) {
	const functions = params.functions ?? {};

	for (const [key, callback] of Object.entries(functions)) {
		module.functions[key] = callback;
	}
}

export default addFunctions;
