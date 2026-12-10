import isOutsideElement from './is-outside-element.js';
import openDialog from './open-dialog.js';
import closeDialog from './close-dialog.js';

function addEvents(module) {
	document.addEventListener('pointerdown', (event) => {
		const rect = module.nodes.dialog.getBoundingClientRect();
		module.state.pointerOriginInside = insideElement(event, rect);
	});

	document.addEventListener('pointerup', (event) => {
		const originInside = module.state.pointerOriginInside;
		module.state.pointerOriginInside = false;

		if (!module.nodes.dialog.open) return;
		if (originInside) return;
		if (!isOutsideElement(event, module.nodes.dialog)) return;
		if (module.nodes.control.includes(event.target)) return;

		module.abortController?.abort();
		closeDialog(module);
	});

	module.nodes.dialog.addEventListener('click', async (event) => {
		const close = event.target.closest(module.props.strings.close);

		if (!close || !module.nodes.dialog.contains(close)) return;

		if (close.hasAttribute(module.props.strings.requestClose)) {
			if (module.abortController) return;
			module.abortController = new AbortController();
			const controller = module.abortController;

			try {
				await module.functions.onRequestClose({ signal: controller.signal });
				closeDialog(module);
			} catch (error) {
				if (controller.signal.aborted) return;
				console.error(error);
				module.functions.onRequestCloseError()
			} finally {
				module.abortController = null;
			}
		} else {
			module.abortController?.abort();
			closeDialog(module);
		}
	});

	// needed for close animations to trigger correctly
	module.nodes.dialog.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		event.preventDefault();

		if (module.abortController && !module.abortController.signal.aborted) {
			module.abortController.abort()
		} else {
			closeDialog(module);
		}
	});

	module.nodes.dialog.addEventListener('cancel', (event) => {
		if (!module.state.cancelable) return;
		if (event.cancelable) event.preventDefault();

		if (module.abortController && !module.abortController.signal.aborted) {
			module.abortController.abort()
		} else {
			closeDialog(module);
		}
	});

	module.nodes.control.forEach((control) => {
		control.addEventListener('click', () => {
			if (module.nodes.dialog.open) return;

			openDialog(module, control);
		});
	});

	module.functions.events?.(module);

	module.eventTarget?.addEventListener(`dialog/${module.id}:close`, () => {
		closeDialog(module);
	});
}

function insideElement(event, rect) {
	return event.clientX >= rect.left &&
		event.clientX <= rect.right &&
		event.clientY >= rect.top &&
		event.clientY <= rect.bottom;
}

export default addEvents;
