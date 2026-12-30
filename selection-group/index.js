import handleErrors from '../../common/utilities/handle-errors.js';
import validateConfig from './library/validate-config.js';
import setConfiguration from './library/set-configuration.js';
import addFunctions from './library/add-functions.js';
import addNodes from './library/add-nodes.js';
import addEvents from './library/add-events.js';

/**
 * @param {object} params
 * @param {string} params.id - The id for the containing element
 *
 * @param {object} [params.attributes]
 * @param {string} [params.attributes.container] - The attribute for the container element.
 * @param {string} [params.attributes.control] - The attribute for controls.
 *
 * @param {string} [params.state]
 * @param {string} [params.state.active] - The attribute identifying the state of controls.
 *
 */

class SelectionGroup {
	constructor(params) {
		this.id = null;
		this.props = {
			attributes: {
				container: null,
				control: null,
			},
			state: {
				active: null,
			},
			multiSelection: false,
		};
		this.nodes = {
			container: null,
			controls: null,
		};
		this.functions = {
			updateGroupEnd: null,
			updateControl: null,
		};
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
}

export default SelectionGroup;
