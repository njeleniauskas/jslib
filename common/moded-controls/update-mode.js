import getMode from './get-mode.js';

/**
 * @param {node} control
 * @param {string} attribute
 * @param {object} params
 * @param {array} params.modes - The array of modes avaiable.
 * @param {boolean} params.shiftKey - Whether the shift key was involved.
 * @param {string} params.method - The update method
 * @returns
 */

function updateMode(control, attribute, params) {
	const currentMode = control.getAttribute(attribute);
	const mode = getMode({ ...params, mode: currentMode });

	if (currentMode === mode) return;

	control.setAttribute(attribute, mode);
}

export default updateMode;
