import updateState from './update-state.js';

function addFunctions(module, params) {
	const functions = params.functions ?? {};

	for (const [key, callback] of Object.entries(functions)) {
		module.functions[key] = callback;
	}

	if (!('updateState' in params.functions)) {
		module.functions.updateState = updateState;
	}
}

export default addFunctions;
