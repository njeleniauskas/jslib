import handleSingleSelection from './handle-single-selection.js';
import handleMultipleSelection from './handle-multiple-selection.js';

function addEvents(module) {
	const handler = module.props.multiSelection ?
		handleMultipleSelection : handleSingleSelection;

	module.nodes.container.addEventListener('click', (event) => {
		const control = event.target.closest(module.props.selectors.control);

		if (!control) return;

		handler(module, control, event);
	});

	module.nodes.container.addEventListener('keydown', (event) => {
		if (![' ', 'Enter'].includes(event.key)) return;
		const control = event.target.closest(module.props.selectors.control);

		if (!control) return;
		event.preventDefault(); //prevents trailing click event

		handler(module, control, event);
	});
}

export default addEvents;
