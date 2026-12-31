function updateState(module) {
	module.state = [];

	module.nodes.controls.forEach((control) => {
		const attributes = module.props.attributes;
		const active = control.getAttribute(attributes.controlState) === 'true';

		if (!active) return;

		const key = control.getAttribute(attributes.controlValue);

		module.state.push({
			prop: key
		});
	});
}

export default updateState;
