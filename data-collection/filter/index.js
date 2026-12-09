import validateConfig from './library/validate-config.js';
import addCustomEvents from './library/add-custom-events.js';

/**
 * DataCollection filter class.
 * @param {object} params
 * @param {object} params.data - The DataCollection.data object.
 * @param {object} params.eventTarget - The EventTarget interface.
 * @param {number} [params.delay] - The delay window for processing input events (keyup). The defuault is 250ms.
 * @param {boolean} [params.deepFilter] - Whether the filter process is shallow or deep. Deep uses recursion to find any nested property.
 */

class DataCollectionFilter {
	#processOrder = 0;

	constructor(params) {
		this.id = null;
		this.props = {
			delay: 250,
			deepFilter: false,
		};
		this.eventTarget = null;
		this.data = null;
		this.state = {
			filters: {},
			groupedKeys: {},
			filtered: false,
			ready: false
		};

		Object.defineProperty(this, 'processOrder', {
			writable: false
		});
		Object.freeze(this.processOrder);

		this.#init(params);
	}

	#init(params) {
		try {
			validateConfig(params);
			this.#setConfiguration(params);
			addCustomEvents(this);
		} catch (errors) {
			if (errors instanceof AggregateError) {
				console.error(errors.message)

				for (const error of errors.errors) {
					console.error(error.message);
				}
			} else {
				console.error(errors);
			}
		}
	}

	#setConfiguration(params) {
		const {eventTarget, id, ...args} = params;
		this.props = {...this.props, ...args};
		this.eventTarget = params.eventTarget;
		this.id = params.id;
	}

	getProcessOrder() {
		return this.#processOrder;
	}

	getFilterGroups() {
		this.eventTarget.dispatchEvent(new CustomEvent('get-filter-groups', {
			detail: {
				dataReady: true
			}
		}));
		this.state.ready = true;
	}

	getGroupedFilterKeys() {
		this.eventTarget.dispatchEvent(new CustomEvent('get-grouped-filter-keys', {
			detail: {
				dataReady: true
			}
		}));
	}
}

export default DataCollectionFilter;
