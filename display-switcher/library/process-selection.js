import updateSingleSelection from '../../common/group-selection/update-single-selection.js';
import updateViewState from './update-view-state.js';

function processSelection(params) {
	const { module, targetChild } = params;

	const isSelected = targetChild.getAttribute(module.props.attributes.selected) === 'true';

	if (!isSelected) {
		const targetID = targetChild.getAttribute(module.props.attributes.controlID);

		updateSingleSelection(module.state.nodes.children, {
			'targetNode': targetChild,
			'selectionAttribute': module.props.attributes.selected,
			'selectionByValue': true,
		});

		updateViewState(module, targetID);

		module.functions.selectionUpdated?.({ module, targetChild });
		module.eventTarget?.dispatchEvent(new CustomEvent(`${module.name}/${module.id}:selection-updated`, {
			detail: {
				targetChild
			}
		}));
	}
}

export default processSelection;
