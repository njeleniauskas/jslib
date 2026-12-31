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
/**
 * @param {object} [params.selectors]
 * @param {string} [params.selectors.container] - The attribute for the container element.
 * @param {string} [params.selectors.control] - The attribute for controls.
 *
 * @param {object} [params.attributes]
 * @param {string} [params.attributes.control] - The control attribute.
 * @param {string} [params.attributes.controlState] - The state attribute.
 * @param {string} [params.attributes.controlValue] - The attribute that stores the control's value.
 * @param {string} [params.attributes.controlMode] - The attribute for the mode of the control.
 *
 * @param {boolean} [params.multiSelection] - Whether controls are single or multi-select.
 * @param {boolean} [params.modedControls] - Whether controls have modes or not.
 *
 * @param {object} [params.modes]
 * @param {string} [params.modes.name] - The name of the mode (for state).
 * @param {array} [params.modes.values] - The array of modes.
 */
```

<br>


# Configurations
The default setup of a `SelectionGroup` is where controls are single selection, single state. But if needed, authors can adjust this by passing in different arguments.

<br>

When `multiSelection: true`, every control can be selected.

<br>

When `modedControls: true`, controls can have more than 2 states beyond active/inactive. These modes are defined by the `modes` argument, and authors need to pass in a `name` array of `values` that represent each mode when a control is "active" (pressed, selected, checked) — `direction` controls that can be set to `['asc', 'desc']` when active for example.

<br>

# Extending functionality
On its own a `SelectionGroup` isn't very useful. Thus, there are two ways to extend the behavior of this component. First, the class will internally track the state of the component (active properties and modes) and can be queried via that `getState()` method. This returns an array of params that can be used.

<br>

The second way to extend this component is by including an `EventTarget` interface as an argument (the `eventTarget` arg). When included, authors can respond to two custom events, which are called at the end of a selection event: `selection-group/{id}:update-group-end` and `selection-group/{id}:update-control`. Both events pass the internal state as an argument via `detail.state`.
