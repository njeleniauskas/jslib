import connectDataCollection from './connect-data-collection.js';
import addOrderedListener from '../../common/add-ordered-listener.js';

function addCustomEvents(module) {
	module.eventTarget;

	module.eventTarget.addEventListener(`data-collection/${module.id}:connect-data-collection`, ({ detail }) => {
		connectDataCollection(module, detail.dataCollection);
	});

	module.eventTarget.addEventListener(`data-collection-sorter/${module.id}:update-sort-params`, ({ detail }) => {
		module.state = detail.state;

		module.eventTarget.dispatchEvent(new CustomEvent(`data-collection/${module.id}:process-collection`));
	});

	addOrderedListener(
		module.eventTarget,
		`data-collection/${module.id}:process-collection`,
		() => module.sortCollection(),
		module.getProcessOrder()
	);
}

export default addCustomEvents;
