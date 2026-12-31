import modulo from '../utilities/modulo.js';

function getMode(params) {
	const {mode, modes, shiftKey, method} = params;
	const modeIndex = modes.indexOf(mode);
	const length = modes.length;
	const lastIndex = length - 1;
	const next = modeIndex + (shiftKey ? -1 : 1);

	if (method === 'step') {
		const target = Math.min(Math.max(next, 0), lastIndex);
		return modes[target];
	} else if (method === 'wrap') {
		const target = modulo(next, length);
		return modes[target];
	}

	return modes[modeIndex];
}

export default getMode;
