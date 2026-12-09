import connectDataCollection from './connect-data-collection.js';
import handleFilterGroupUpdate from './handle-filter-group-update.js';
import addFilterGroups from './add-filter-groups.js';
import processFilter from './process-filter.js';
import addOrderedListener from '../../common/add-ordered-listener.js';

/**
 * @param {object} module - The class module.
 */

function addCustomEvents(module) {
	module.eventTarget.addEventListener(`data-collection/${module.id}:connect-data-collection`, ({ detail }) => {
		connectDataCollection(module, detail.dataCollection);
	});

	module.eventTarget.addEventListener('update-filter-group', ({ detail }) => {
		handleFilterGroupUpdate(module, detail.filter);
	});

	module.eventTarget.addEventListener('add-grouped-filter-keys', ({ detail }) => {
		addFilterGroups(module, detail.group);
	});

	addOrderedListener(
		module.eventTarget,
		`data-collection/${module.id}:process-collection`,
		() => processFilter(module),
		module.getProcessOrder()
	)
}

export default addCustomEvents;
