function updateGroupModes(params) {
	const { controls, control, mode, attribute } = params;

	controls.forEach((item) => {
		if (item === control) {
			item.setAttribute(attribute, mode);
		} else {
			item.removeAttribute(attribute);
		}
	});
}

export default updateGroupModes;
