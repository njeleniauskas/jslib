function addNodes(module) {
	module.nodes.container = document.querySelector(module.props.selectors.container);
	module.nodes.controls = [...module.nodes.container.querySelectorAll(module.props.selectors.control)];
}

export default addNodes;
