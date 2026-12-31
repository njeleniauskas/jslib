function setConfiguration(module, params) {
	module.id = params.id;

	const selectors = params.selectors ?? {};

	module.props.selectors.container = selectors.container ?
		selectors.container : `[data-selection-group="${module.id}"]`;
	module.props.selectors.control = selectors.control ?
		selectors.control : `[data-selection-group-control]`;

	const attributes = params.attributes ?? {};

	module.props.attributes.control = attributes.control ?
		attributes.control : `data-selection-group-control`;
	module.props.attributes.controlState = attributes.controlState ?
		attributes.controlState : 'data-selected';
	module.props.attributes.controlValue = attributes.controlValue ?
		attributes.controlValue : module.props.attributes.control;
	module.props.attributes.controlMode = attributes.controlMode ?
		attributes.controlMode : 'data-selection-group-control-mode';

	module.props.multiSelection = 'multiSelection' in params ?
		params.multiSelection : false;
	module.props.modedControls = 'modedControls' in params ?
		params.modedControls : false;
	module.props.modes = 'modes' in params ?
		params.modes : null;

	module.eventTarget = params.eventTarget ? params.eventTarget : null;
}

export default setConfiguration;
