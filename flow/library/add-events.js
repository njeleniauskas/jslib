import getFocusableElement from './get-focusable-element.js';
import updateStep from './update-step.js';

function addEvents(module) {
	module.nodes.flow.addEventListener('click', async (event) => {
		const target = event.target;
		const next = module.state.step.children.next;

		if (next && (target === next || next.contains(target))) {
			if (!('next' in module.state.step.actions)) return;
			if (!module.state.canUpdate) return;

			const canProceed = await module.state.step.actions.next(module.state);

			if (canProceed === false) return;

			const targetStep = getNextStep(1, module);

			updateStep(targetStep, module);

			const child = getFocusableElement(0, module.state.step.container, module.props.strings.focusable);

			child.focus();

			module.eventTarget?.dispatchEvent(new CustomEvent(`flow/${module.id}:step-next-end`, {
				detail: {
					name: targetStep.name
				}
			}));

			return;
		}

		const back = module.state.step.children.back;

		if (back && (target === back || back.contains(target))) {
			if (!('back' in module.state.step.actions)) return;
			if (!module.state.canUpdate) return;

			const canProceed = await module.state.step.actions.back(module.state);

			if (canProceed === false) return;

			const targetStep = getNextStep(-1, module);

			updateStep(targetStep, module);

			const child = getFocusableElement(-1, module.state.step.container, module.props.strings.focusable);

			child.focus();

			module.eventTarget.dispatchEvent(new CustomEvent(`flow/${module.id}:step-back-end`, {
				detail: {
					name: targetStep.name
				}
			}));
		}
	});

	module.eventTarget?.addEventListener(`flow/${module.id}:can-update`, ({detail}) => {
		module.state.canUpdate = detail.canUpdate;
	});

	module.eventTarget?.addEventListener(`flow/${module.id}:change-step`, ({detail}) => {
		const targetStep = module.steps[detail.targetID];

		updateStep(targetStep, module);
	});

	module.eventTarget?.addEventListener(`flow/${module.id}:reset`, () => {
		module.resetFlow();
	});
}

function getNextStep(step, module) {
	const keys = Object.keys(module.steps);
	const currentIndex = keys.indexOf(module.state.step.name);
	const name = keys[currentIndex + step];

	return module.steps[name];
}

export default addEvents;
