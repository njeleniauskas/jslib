/**
 *
 * @param {object} params
 * @param {string} params.id
 * @param {array} params.data
 * @param {string} params.display
 * @param {object} params.templates
 * @param {number} params.startingIndex
 * @param {number} params.endingIndex
 * @param {string} params.collectionAttribute
 * @param {string} params.messageBehavior
 * @param {string} params.messageAttribute
 * @param {string} params.message
 */

function createNewFragment(params) {
	const length = params.data.length;
	const fragment = document.createDocumentFragment();
	let collection;
	let addMessage;

	if (length !== 0) {
		const template = params.templates[params.display];

		collection = template(params.data, {
			startingIndex: params.startingIndex,
			endingIndex: params.endingIndex,
			attribute: params.collectionAttribute,
			id: params.id
		});
	}

	if (params.messageBehavior === 'always'
		|| (params.messageBehavior === 'onEmpty' && length === 0)) {
		addMessage = true;
	}

	if (addMessage) {
		const message = document.createElement('div');

		message.setAttribute(params.messageAttribute, params.id);
		message.textContent = params.message;

		fragment.appendChild(message);
	}

	if (collection instanceof Element) {
		fragment.appendChild(collection);
	}

	return fragment;
}

export default createNewFragment;
