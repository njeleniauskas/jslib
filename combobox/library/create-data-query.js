function createDataQuery(module, params) {
	if (module.eventTarget !== null && 'eventTargetReadyEvent' in params) {
		module.eventTarget.addEventListener(params.eventTargetReadyEvent, (args) => {
			module.eventTarget.dispatchEvent(new CustomEvent(`${module.name}/${module.id}:query-function-end`))
		});
	}

	const callback = typeof params.callback === 'function' ?
		params.callback : null;

	return async (event, module) => {
		try {
			if (callback !== null) {
				await callback(event, module);
			}
		} catch (error) {
			console.error(error);
			throw error;
		}

		if (module.state.dataSrc !== module.state.querySrc) {
			module.state.dataSrc = module.state.querySrc;
		}

		if (!('eventTargetReadyEvent' in params)) module.functions.queryFunctionEnd(event, module);
	}
}

export default createDataQuery;
