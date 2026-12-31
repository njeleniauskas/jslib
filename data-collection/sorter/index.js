import handleErrors from '../../common/utilities/handle-errors.js';
import validateConfig from './library/validate-config.js';
import setConfiguration from './library/set-configuration.js';
import addCustomEvents from './library/add-custom-events.js';
import setState from './library/set-state.js';
import sortDataCollection from '../common/sort-data-collection.js';

/**
 * @param {object} params
 * @param {string} params.id - The id of the class.
 * @param {object} [params.functions]
 * @param {function} [params.functions.getState] - The callback function that sets sort params.
 * @param {object} params.eventTarget - The EventTarget interface.
 */

class DataCollectionSorter {
	#processOrder = 2;

	constructor(params) {
		this.id;
		this.props = {
			name: null,
		};
		this.data = null;
		this.functions = {
			getState: null
		};
		this.state = [];
		this.eventTarget = null;

		this.#init(params);
	}

	#init(params) {
		try {
			validateConfig(params);
			setConfiguration(this, params);
			addCustomEvents(this);

			if ('getState' in this.functions) {
				setState(this);
			}
		} catch (errors) {
			handleErrors(errors);
		}
	}

	sortCollection() {
		sortDataCollection(this.data.live, this.state);
		// sortDataCollection(this.data.live, {
		// 	prop: this.state.sortProp,
		// 	direction: this.state.sortDirection
		// });
	}

	getProcessOrder() {
		return this.#processOrder;
	}
}

export default DataCollectionSorter;
