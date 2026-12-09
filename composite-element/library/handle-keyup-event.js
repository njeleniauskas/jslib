import inArray from '../../common/utilities/in-array.js';

/**
 * @param {event} event - The keyup event.
 * @param {class} module - The class module.
 */

function handleKeyupEvent(event, module) {
	if (!inArray(module.props.keys.selection, event.key)) {
		return;
	}

	const children = module.state.nodes.children;
	const clonedChildren = children === null ? null : [...children];
	const targetChild = module.state.nodes.focusedChild;

	module.functions.focusTargetReleased?.({ module, event, children, targetChild });
	module.eventTarget?.dispatchEvent(new CustomEvent(`${module.name}/${module.id}:focus-target-released`, {
		detail: {
			event,
			children: clonedChildren,
			targetChild
		}
	}));
}

export default handleKeyupEvent;
