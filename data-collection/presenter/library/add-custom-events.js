import connectDataCollection from './connect-data-collection.js';
import updateCollectionName from './update-collection-name.js';
import updateState from './update-state.js';
import renderCollection from './render-collection.js';
import addOrderedListener from '../../common/add-ordered-listener.js';

/**
 * @param {object} module - The class module.
 */

function addCustomEvents(module) {
	module.eventTarget.addEventListener(`data-collection/${module.id}:connect-data-collection`, ({ detail }) => {
		connectDataCollection(module, detail.dataCollection);
	});
	module.eventTarget.addEventListener(`data-collection/${module.id}:update-collection-name`, ({ detail }) => {
		updateCollectionName(module, detail.name);
	});
	module.eventTarget.addEventListener(`data-collection/${module.id}:update-presenter-state`, ({ detail }) => {
		updateState(module, detail.params)
	});

	addOrderedListener(
		module.eventTarget,
		`data-collection/${module.id}:process-collection`,
		() => renderCollection(module),
		module.getProcessOrder()
	)
}

export default addCustomEvents;
