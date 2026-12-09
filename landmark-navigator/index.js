/**
 * @param {object} params
 * @param {string} atttribute - The data attribute to identify landmark regions.
 */

class LandmarkNavigator {
	constructor(params) {
		this.nodes = null;
		this.key = null;
		this.attribute = null;
		this.lastIndex = null;
		this.state = {};
		this.eventTarget = null;

		this.#init(params);
	}

	#init(params) {
		const args = params ?? {};

		this.key = 'key' in args ? args.key : 'F6';
		this.attribute = 'attribute' in args ? args.attribute : '[data-landmark]';
		this.nodes = [...document.querySelectorAll(this.attribute)];
		this.lastIndex = this.nodes.length - 1;
		this.eventTarget = 'eventTarget' in args ? args.eventTarget : null;

		this.#addEvents();
	}

	#addEvents() {
		window.addEventListener('keydown', (event) => {
			if (event.key !== this.key) return;

			this.handleKeydownEvent(event);
		});

		this.nodes.forEach((node) => {
			node.addEventListener('blur', (event) => {
				node.removeAttribute('tabindex');
			});
		});

		this.eventTarget?.addEventListener('landmark-navigator:update-nodes', () => {
			this.nodes = [...document.querySelectorAll(this.attribute)];
			this.lastIndex = this.nodes.length - 1;
		});
	}

	handleKeydownEvent(event) {
		this.state = this.getState();

		if (!this.state.nodeIsLandmark) {
			event.preventDefault();

			const landmark = this.state.node.closest(this.attribute);

			if (landmark) {
				landmark.setAttribute('tabindex', '-1');
				landmark.focus();
			} else {
				const index = !event.shiftKey ? 0 : this.lastIndex;
				this.nodes[index].setAttribute('tabindex', '-1');
				this.nodes[index].focus();
			}

			return;
		}

		if (this.state.nodeIsLandmark) {
			const currentIndex = this.nodes.indexOf(this.state.node);
			const isFirstAndBack = currentIndex === 0 && event.shiftKey;
			const isLastAndForward = currentIndex === this.lastIndex && !event.shiftKey;

			if (!isFirstAndBack && !isLastAndForward) {
				event.preventDefault();
				const step = event.shiftKey ? -1 : 1;
				const target = this.nodes[currentIndex + step];

				target.setAttribute('tabindex', '-1');
				target.focus();
				return;
			}
		}

		this.state = {};
	}

	getState() {
		const node = document.activeElement ?? document.body;

		return {
			node: node,
			nodeIsLandmark: this.nodes.includes(node)
		}
	}
}

export default LandmarkNavigator;
