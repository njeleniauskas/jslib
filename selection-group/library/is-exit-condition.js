function isExitCondition(control, props, shiftKey) {
	const mode = control.getAttribute(props.attributes.controlMode);
	if (!mode) return false;

	const index = props.modes.values.indexOf(mode);
	const lastIndex = props.modes.values.length - 1;
	return shiftKey ? index === 0 : index === lastIndex;
}

export default isExitCondition;
