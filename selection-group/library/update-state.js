function updateState(module) {
	module.state = [];

	module.nodes.controls.forEach((control) => {
		const attributes = module.props.attributes;
		const active = control.getAttribute(attributes.controlState) === 'true';
		let row = {};

		if (!active) return;

		const key = control.getAttribute(attributes.controlValue);

		row.prop = key

		if (module.props.modedControls) {
			const value = control.getAttribute(attributes.controlMode);
			row[module.props.modes.name] = value;
		}

		module.state.push(row);
	});
}

export default updateState;
