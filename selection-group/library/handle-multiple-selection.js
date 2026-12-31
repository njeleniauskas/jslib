import updateGroupSelection from '../../common/group-selection/update-group-selection.js';
import updateMultipleSelection from '../../common/group-selection/update-multi-selection.js';
import getUpdateStatus from './get-update-status.js';
import updateMode from '../../common/moded-controls/update-mode.js';

function handleMultipleSelection(module, control, event) {
	const pressed = control.getAttribute(module.props.attributes.controlState);
	const canUpdate = getUpdateStatus({
		control,
		pressed,
		props: module.props,
		shiftKey: event.shiftKey
	});

	if (canUpdate.selection) {
		updateGroupSelection(module.nodes.controls, updateMultipleSelection, {
			targetNode: control,
			selectionAttribute: module.props.attributes.controlState,
			selectionByValue: true,
		});
	}

	if (canUpdate.mode) {
		updateMode(control, module.props.attributes.controlMode, {
			modes: module.props.modes.values,
			shiftKey: event.shiftKey,
			method: 'step'
		});
	} else {
		control.removeAttribute(module.props.attributes.controlMode);
	}

	module.functions.updateState(module);
	module.eventTarget?.dispatchEvent(new CustomEvent(`selection-group/${module.id}:update-group-end`, {
		detail: {
			state: module.state
		}
	}));
}

export default handleMultipleSelection;
