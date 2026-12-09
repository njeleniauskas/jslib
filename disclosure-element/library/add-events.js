function addEvents(module) {
	module.nodes.control.addEventListener('click', (event) => {
		const pressed = module.nodes.control.getAttribute(module.props.attributes.pressed) === 'true';

		module.nodes.control.setAttribute(module.props.attributes.pressed, String(!pressed));
		module.nodes.target.setAttribute(module.props.attributes.visibility, String(pressed));

		module.eventTarget?.dispatchEvent(new CustomEvent(`disclosure-element/${module.id}:click`, {
			detail: {
				pressed: !pressed
			}
		}));
	});
}

export default addEvents;
