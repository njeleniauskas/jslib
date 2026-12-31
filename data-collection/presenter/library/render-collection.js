import createNewFragment from './create-new-fragment.js';

/**
 * @param {object} params.presenter - The presenter class.
 */

function renderCollection(presenter) {
	presenter.eventTarget.dispatchEvent(new CustomEvent(`data-collection/${presenter.id}:render-collection-start`));

	const attributes = presenter.props.attributes;
	let newFragment;
	let message;

	if (presenter.data.live.length === 0) {
		message = presenter.messages.empty(presenter);
	} else {
		message = presenter.messages.showing(presenter);
	}

	const args = {
		id: presenter.id,
		data: presenter.data.live,
		display: presenter.state.display,
		templates: presenter.props.templates,
		startingIndex: presenter.state.startingIndex,
		endingIndex: presenter.state.endingIndex,
		collectionAttribute: presenter.props.attributes.collection,
		messageBehavior: presenter.props.messageBehavior,
		messageAttribute: presenter.props.attributes.message,
		message: message
	};

	newFragment = createNewFragment(args);

	if (presenter.nodes.collection !== null || presenter.nodes.collection !== undefined) {
		presenter.nodes.container.replaceChildren();
	}

	presenter.nodes.container.appendChild(newFragment);

	presenter.nodes.collection = presenter.nodes.container.querySelector(`[${attributes.collection}]`);
	presenter.nodes.message = presenter.nodes.container.querySelector(`[${attributes.message}]`);

	if (presenter.liveRegionManager !== null) {
		presenter.liveRegionManager.addMessage(message);
	} else {
		presenter.nodes.liveRegion.innerHTML = message;
	}

	presenter.eventTarget.dispatchEvent(new CustomEvent(`data-collection/${presenter.id}:render-collection-end`, {
		detail: {
			displaySize: presenter.state.displaySize
		}
	}));
}

export default renderCollection;
