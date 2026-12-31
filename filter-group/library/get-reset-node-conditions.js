import filterStateEmpty from './filter-state-empty.js';

/**
 * Checks whether the reset node should be flagged (or not).
 * @param {object} params
 * @param {object} params.group
 * @param {object} params.nodes
 * @param {boolean} params.multiSelection
 * @param {boolean} params.hasReset
 * @param {object} params.filter
 * @param {string} params.indicatorVisible
 * @param {string} params.indicatorSelected
 * @returns boolean
 */

function getResetNodeConditions(params) {
	if (params.multiSelection && params.hasReset) {
		const filterEmpty = filterStateEmpty(params.filter);
		const activeControls = params.nodes.control.filter((control) => control.getAttribute(params.indicatorSelected) === 'true').length;
		const visible = params.nodes.reset.classList.contains(params.indicatorVisible);

		if (!filterEmpty) {
			if (activeControls > 1 && !visible) return true;
			if (activeControls < 2 && visible) return true;
		} else {
			if (visible) return true;
		}
	}

	return false;
}

export default getResetNodeConditions;
