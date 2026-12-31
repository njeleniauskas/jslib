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
 * @param {string} [params.attributes.control] - The control attribute.
 * @param {string} [params.attributes.controlState] - The state attribute.
 * @param {string} [params.attributes.controlValue] - The attribute that stores the control's value.
 * @param {string} [params.attributes.controlMode] - The attribute for the mode of the control.
 *
 * @param {boolean} [params.multiSelection] - Whether controls are single or multi-select.
 * @param {boolean} [params.modedControls] - Whether controls have modes or not.
 *
 * @param {object} [params.modes]
 * @param {string} [params.modes.name] - The name of the mode (for state).
 * @param {array} [params.modes.values] - The array of modes.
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
			modes: {
				name: null,
				values: null,
			},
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

	getState() {
		this.functions.updateState(this);
		return this.state;
	}
}

export default SelectionGroup;
