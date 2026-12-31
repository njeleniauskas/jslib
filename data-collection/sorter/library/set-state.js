function setState(module) {
	module.state = module.functions.getState?.();
}

export default setState;
