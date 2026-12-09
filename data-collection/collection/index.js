import validateConfig from './library/validate-config.js';
import getCollectionArgs from './library/get-collection-args.js';
import validateCollectionArgs from './library/validate-collection-args.js';
import collectData from './library/collect-data.js';
import handleErrors from '../../common/utilities/handle-errors.js';
import parseResponseJSON from './library/parse-response-json.js';

/**
 * The core DataCollection class, containing the reference and live datasets.
 * @param {object} params
 * @param {string | number} params.id - The ID to connect each class together.
 * @param {object} params.eventTarget - The EventTarget interface.
 * @param {object} params.parser - A function to parse a fetch request's json response.
 *
 * @param {object} [params.data] - The arguments needed (and optional) for data collection.
 * @param {string} [params.data.type] - The type of resource being requested [object, or featch].
 * @param {string} [params.data.resource] - The uri of the resource needed.
 * @param {string} [params.data.name] - The human-readable name of the collection (akin to aria-label or name attribute).
 * @param {object} [params.data.options] - The options used in the fetch request.
 *
 * @param {object} [params.data.transform]
 * @param {string} [params.data.transform.objectKeyName] - The property name for the key that will store the object property key. When the JSON is a map (not an array of objects).
 * @param {{prop: string, value: string}[]}} [params.data.transform.prefilter] - An array of prefilter key/value objects. * @param {object} [params.data.transform.presort]
 * @param {string} [params.data.transform.presort.prop] - The object property to sort by.
 * @param {'asc' | 'desc'} [params.data.transform.presort.direction] - The sort direction needed.
 */

class DataCollection {
	constructor(params) {
		this.id = null;
		this.props = {
			type: null,
			resource: null,
			name: null,
			options: null,
			transform: {
				objectKeyName: null,
				prefilter: null,
				presort: null,
			}
		};
		this.eventTarget = null;
		this.parser = null;
		this.data = {
			ref: null,
			live: null,
		};

		this.#init(params);
	}

	#init (params) {
		try {
			validateConfig(params);
			this.#setConfiguration(params);
		} catch (errors) {
			handleErrors(errors);
		}
	}

	#setConfiguration(params) {
		const { data: { args = {}, ...data } = {}, ...props } = params;

		this.props = {...this.props, ...data};
		this.props.args = { ...this.props.args, ...args };
		this.parser = 'parser' in params ? params.parser : parseResponseJSON;
		this.eventTarget = props.eventTarget;
		this.id = props.id;
	}

	async getCollection(params) {
		try {
			const args = getCollectionArgs(params, this);

			validateCollectionArgs(args);

			this.props = {...this.props, ...args};

			this.data.ref = await collectData(this, args);
			//shallow copy (prevents ref mutation errors)
			this.data.live = this.data.ref.slice();
			this.eventTarget.dispatchEvent(new CustomEvent(`data-collection/${this.id}:connect-data-collection`, {
				detail: {
					dataCollection: this
				}
			}));

			return this.data.live;
		} catch (errors) {
			handleErrors(errors);
		}
	}
};

export default DataCollection;
