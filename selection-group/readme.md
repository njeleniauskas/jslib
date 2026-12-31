![Static Badge](https://img.shields.io/badge/Version-1.1-%2327B17E)
![Static Badge](https://img.shields.io/badge/Status-Stable-%2327B17E)
---

<br>

# Overview and setup
A `SelectionGroup` is a class that handles the selection state of a group of tabbable elements. Setting one up is simple, requiring only a few args and a container and elements to exist in the DOM:

```javascript
const selectionGroup = new SelectionGroup({
	id: 'group-a'
});
```

```html
<div data-selection-group="{id}">
	<element data-selection-group-control></element>
	...
</div>
```

<br>

Additional arguments that can be passed include:

```javascript
/*
 * @param {object} [params.attributes]
 * @param {string} [params.attributes.container] - The attribute for the container  element.
 * @param {string} [params.attributes.control] - The attribute for controls.
 *
 * @param {string} [params.state]
 * @param {string} [params.state.active] - The attribute identifying the state of controls.
 */
```

<br>

KILL THE HOOKS
# Extending functionality
On its own a `SelectionGroup` isn't very useful. Thus, there are two ways to extend the behavior of this component. First, authors can pass in custom functions to respond to two events:

```javascript
const args = {
	functions: {
		updateGroupEnd: updateGroupFn,
		updateControl: updateControlFn
	}
}
```

The `updateGroupEnd` fires at the end of a selection change, while `updateControl` fires if a currently selected control is clicked. Either callback can be used to provide more functionality needed.

<br>

The second way to extend this component is by including an `EventTarget` interface as an argument (e.g. `eventTarget: interface`). When included, authors can respond to two custom events, which mirror the call of position of each custom function: `selection-group/{id}:update-group-end` and `selection-group/{id}:update-control`. And both events pass the currently clicked/selected target as an argument via `detail.activeControl`.


# Public methods
If needed, authors can use the class method `getActiveControl()` to return the currently active control. This allows other functions to easily query the state of this component as needed.


# Notes
- explore multi-selection functionality.
