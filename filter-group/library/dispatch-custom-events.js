/**
 * @param {object} params
 * @param {object} params.eventTarget
 * @param {object} params.props
 * @param {object} params.state
 */

function dispatchCustomEvents(params) {
	params.eventTarget.dispatchEvent(new CustomEvent('update-filter-group', {
		detail: {
			filter: params.state.filter
		}
	}))
}

export default dispatchCustomEvents;
