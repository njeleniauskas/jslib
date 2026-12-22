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

		abortAndClearController(module)
		closeDialog(module);
	});

	module.nodes.dialog.addEventListener('click', async (event) => {
		const close = event.target.closest(module.props.strings.close);

		if (!close || !module.nodes.dialog.contains(close)) return;

		if (close.hasAttribute(module.props.strings.requestClose)) {
			event.preventDefault();
			if (module.state.requestCloseActive) return;

			module.state.requestCloseActive = true;

			const controller = module.getAbortController();

			try {
				await module.functions.onRequestClose();
				closeDialog(module);
				abortAndClearController(module);
			} catch (error) {
				if (controller.signal.aborted) return;
				console.error(error);
				module.functions.onRequestCloseError()
			} finally {
				module.state.requestCloseActive = false;
			}
		} else {
			abortAndClearController(module);
			closeDialog(module);
		}
	});

	// needed for animations to trigger (aborted close is not cancellable 2nd time)
	module.nodes.dialog.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		event.preventDefault();

		if (module.state.abortController && !module.state.abortController.signal.aborted) {
			abortAndClearController(module)
		} else {
			closeDialog(module);
		}
	});

	module.nodes.dialog.addEventListener('cancel', (event) => {
		if (!module.state.cancelable) return;
		if (event.cancelable) event.preventDefault();

		if (module.state.abortController && !module.state.abortController.signal.aborted) {
			abortAndClearController(module);
		} else {
			closeDialog(module);
		}
	});

	module.nodes.control.forEach((control) => {
		control.addEventListener('click', () => {
			if (!control.hasAttribute(module.props.strings.controlAttribute)) return;
			if (control.getAttribute(module.props.strings.disabled) === 'true') return;
			if (module.nodes.dialog.open) return;

			openDialog(module, control);
		});
	});

	module.functions.events?.(module);

	module.eventTarget?.addEventListener(`dialog/${module.id}:close`, () => {
		closeDialog(module);
	});
}

function abortAndClearController(module) {
	module.state.abortController?.abort();
	module.state.abortController = null;
}

function insideElement(event, rect) {
	return event.clientX >= rect.left &&
		event.clientX <= rect.right &&
		event.clientY >= rect.top &&
		event.clientY <= rect.bottom;
}

export default addEvents;
