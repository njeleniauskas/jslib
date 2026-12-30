function setConfiguration(module, params) {
	module.id = params.id;

	const attributes = params.attributes ?? {};

	module.props.attributes.container = attributes.container ?
		attributes.container : `[data-selection-group="${module.id}"]`;
	module.props.attributes.control = attributes.control ?
		attributes.control : `[data-selection-group-control]`;

	const state = params.state ?? {};

	module.props.state.active = state.active ?
		state.active : 'data-selected';

	module.eventTarget = params.eventTarget ? params.eventTarget : null;
}

export default setConfiguration;
