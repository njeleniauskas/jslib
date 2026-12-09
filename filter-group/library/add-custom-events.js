/**
 * @param {object} module - The class module.
 */

function addCustomEvents(module) {
	module.eventTarget.addEventListener('get-grouped-filter-keys', ({ detail }) => {
		if (detail.dataReady) {
			module.eventTarget.dispatchEvent(new CustomEvent('add-grouped-filter-keys', {
				detail: {
					group: module.props.group
				}
			}));
		}
	});

	module.eventTarget.addEventListener('get-filter-groups', ({ detail }) => {
		if (detail.dataReady) {
			module.eventTarget.dispatchEvent(new CustomEvent('update-filter-group', {
				detail: {
					filter: module.state.filter
				}
			}))
		}
	})
}

export default addCustomEvents;
