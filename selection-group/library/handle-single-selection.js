import updateGroupSelection from '../../common/group-selection/update-group-selection.js';
import updateSingleSelection from '../../common/group-selection/update-single-selection.js';
import updateMode from '../../common/moded-controls/update-mode.js';
import updateGroupModes from '../../common/moded-controls/update-group-modes.js';

function handleSingleSelection(module, control, event) {
	if (control.getAttribute(module.props.attributes.controlState) === 'false') {
		updateGroupSelection(module.nodes.controls, updateSingleSelection, {
			targetNode: control,
			selectionAttribute: module.props.attributes.controlState,
			selectionByValue: true
		});

		if (canUpdateMode(module)) {
			updateGroupModes({
				controls: module.nodes.controls,
				control,
				mode: module.props.modes.values[0],
				attribute: module.props.attributes.controlMode
			});
		}

		module.functions.updateState(module);
		module.eventTarget?.dispatchEvent(new CustomEvent(`selection-group/${module.id}:update-group-end`, {
			detail: {
				state: module.state
			}
		}));
	} else {
		if (canUpdateMode(module)) {
			updateMode(control, module.props.attributes.controlMode, {
				modes: module.props.modes.values,
				shiftKey: event.shiftKey,
				method: 'wrap'
			});
		}

		module.functions.updateState(module);
		module.eventTarget?.dispatchEvent(new CustomEvent(`selection-group/${module.id}:update-control`, {
			detail: {
				state: module.state
			}
		}));
	}
}

function canUpdateMode(module) {
	return module.props.modedControls && module.props.modes.values.length !== 0;
}

export default handleSingleSelection;
