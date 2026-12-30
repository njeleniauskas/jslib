function setConfiguration(module, params) {
	module.id = params.id;

	module.functions = 'functions' in params ?
		params.functions : {};

	module.eventTarget = params.eventTarget ? params.eventTarget : null;
}

export default setConfiguration;
