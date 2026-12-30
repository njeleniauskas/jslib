function addNodes(module) {
	module.nodes.container = document.querySelector(module.props.attributes.container);
	module.nodes.controls = [...module.nodes.container.querySelectorAll(module.props.attributes.control)];
}

export default addNodes;
