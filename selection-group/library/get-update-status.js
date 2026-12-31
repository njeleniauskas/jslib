import isExitCondition from './is-exit-condition.js';

function getUpdateStatus(params) {
	const { control, pressed, props, shiftKey } = params;

	if (!props.modedControls) {
		return { selection: true, mode: false };
	}

	const isPressed = pressed === 'true';
	const shouldExit = isExitCondition(control, props, shiftKey);

	return {
		selection: !isPressed || shouldExit,
		mode: !isPressed || (isPressed && !shouldExit)
	}
}

export default getUpdateStatus;
