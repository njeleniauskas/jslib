import processSelection from './process-selection.js';
import addNodes from './add-nodes.js';
import updateSingleSelection from '../../common/group-selection/update-single-selection.js';
import updateViewState from './update-view-state.js';

function addEvents(module) {
	module.eventTarget?.addEventListener(`${module.name}/${module.id}:get-views`, () => {
		addNodes(module);
	});

	module.eventTarget?.addEventListener(`${module.name}/${module.id}:process-selection`, ({detail}) => {
		if (module.state.nodes.children === null) {
			module.processNavigationContext('initial', {
				contexts: module.nodes.contexts,
				initialContext: module.nodes.initialContext
			});
		}

		const targetChild = module.state.nodes.children[detail.targetIndex];

		processSelection({ module, targetChild });
	});

	module.eventTarget?.addEventListener(`${module.name}/${module.id}:update-controls`, ({detail}) => {
		module.nodes.contexts.forEach((context) => {
			const children = [...context.querySelectorAll(`[${module.props.attributes.child}="${module.id}"]`)];

			const targetChild = children.find((child) => child.getAttribute(module.props.attributes.controlID) === detail.targetID);

			updateSingleSelection(children, {
				'targetNode': targetChild,
				'selectionAttribute': module.props.attributes.selected,
				'selectionByValue': true,
			});
		});
	});

	module.eventTarget?.addEventListener(`${module.name}/${module.id}:update-views`, ({detail}) => {
		updateViewState(module, detail.targetID);
	});
}

export default addEvents;
