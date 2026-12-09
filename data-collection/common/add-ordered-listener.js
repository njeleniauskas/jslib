/**
 * @param {EventTarget} eventTarget - the EventTarget interface.
 * @param {string} name - the name of the custom event.
 * @param {function} callback - the function that the listener triggers.
 * @param {integer} order - the order the process should be added
 */

const entries = new WeakMap();

function addOrderedListener(eventTarget, name, callback, order = 0) {
	let entry = entries.get(eventTarget);
	if (!entry) entries.set(eventTarget, (entry = new Map()));

	let collection = entry.get(name);
	if (!collection) entry.set(name, (collection = []));

	collection.push({ order, callback });
	collection.sort((a, b) => a.order - b.order);

	collection.forEach((item) => eventTarget.removeEventListener(name, item.callback));
	collection.forEach((item) => eventTarget.addEventListener(name, item.callback));
}

export default addOrderedListener;
