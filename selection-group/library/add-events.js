import updateGroupSelection from '../../common/group-selection/update-group-selection.js';
import updateSingleSelection from '../../common/group-selection/update-single-selection.js';
import updateMultipleSelection from '../../common/group-selection/update-multi-selection.js';

function addEvents(module) {
	module.nodes.container.addEventListener('click', (event) => {
		const control = event.target.closest(module.props.attributes.control);

		if (!control) return;
		if (control.getAttribute(module.props.state.active) === 'false') {
			const callback = module.props.multiSelection ?
				updateMultipleSelection : updateSingleSelection;

			updateGroupSelection(module.nodes.controls, callback, {
				targetNode: control,
				selectionAttribute: module.props.state.active,
				selectionByValue: true
			});

			module.functions.updateGroupEnd?.(control, module.nodes, module.props);
			module.eventTarget?.dispatchEvent(new CustomEvent(`selection-group/${module.id}:update-group-end`, {
				detail: {
					activeControl: control
				}
			}));
		} else {
			module.functions.updateControl?.(control, module.props);
			module.eventTarget?.dispatchEvent(new CustomEvent(`selection-group/${module.id}:update-control`, {
				detail: {
					activeControl: control
				}
			}));
		}
	});
}

export default addEvents;
