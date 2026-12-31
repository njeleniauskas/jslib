import handleErrors from '../common/utilities/handle-errors.js';
import validateConfig from './library/validate-config.js';
import setConfiguration from './library/set-configuration.js';
import addFunctions from './library/add-functions.js';
import addNodes from './library/add-nodes.js';
import addEvents from './library/add-events.js';

/**
 * @param {object} params
 * @param {string} params.id - The id for the containing element
 *
 * @param {object} [params.selectors]
 * @param {string} [params.selectors.container] - The attribute for the container element.
 * @param {string} [params.selectors.control] - The attribute for controls.
 *
 * @param {object} [params.attributes]
 * @param {string} [params.attributes.control] -
 * @param {string} [params.attributes.controlState] -
 * @param {string} [params.attributes.controlValue] -
 * @param {string} [params.attributes.controlMode] -
 *
 * @param {string} [params.multiSelection]
 * @param {string} [params.modedControls]
 * @param {string} [params.modes]
 *
 */

class SelectionGroup {
	constructor(params) {
		this.id = null;
		this.props = {
			selectors: {
				container: null,
				control: null,
			},
			attributes: {
				control: null,
				controlState: null,
				controlValue: null,
				controlMode: null,
			},
			multiSelection: false,
			modedControls: false,
			modes: null,
		};
		this.nodes = {
			container: null,
			controls: null,
		};
		this.functions = {
			updateState: null,
		};
		this.state = [];
		this.eventTarget = null;

		this.#init(params);
	}

	#init(params) {
		try {
			validateConfig(params);
			setConfiguration(this, params);
			addFunctions(this, params);
			addNodes(this);
			addEvents(this);
		} catch (errors) {
			handleErrors(errors);
		}
	}

	getActiveControl() {
		return this.nodes.controls.find((control) => control.getAttribute(this.props.state.active) === 'true');
	}

	getState() {
		this.functions.updateState(this);
		return this.state;
	}
}

export default SelectionGroup;
