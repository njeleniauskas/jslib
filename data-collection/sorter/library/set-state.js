function setState(module) {
	const data = module.functions.getState?.();

	module.state.sortProp = data.prop;
	module.state.sortDirection = data.direction;
}

export default setState;
