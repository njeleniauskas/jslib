# Overview
The `DataCollectionPresenter` class handles rendering the collection based on how other modules have prepared the live collection.

<br>

Because the presenter interacts directly with the DOM, proper setup includes a few more steps.

<br>

## HTML
At minimum, HTML for the container and live region must be present. The collection and message elements are optional as they are automatically added on the first render:

<br>

```html
<div data-{container}="ID">
	<div data-{message}>...</div>
	<div data-{collection}="ID">
		...
	</div>
</div>

<!--somewhere else -->
<div aria-live="polite" data-{live-region}=""></div>
```

<br>

## Module Arguments
The module requires a few more arguments beyond the EventTarget interface, including a unique id, node attributes, and at least one display template:

<br>

```javascript
const presenterArgs = {
	id: 'ID',
	attributes: {
		container: 'data-{container}',
		collection: 'data-{collection}',
		message: 'data-{message}',
		liveRegion: '{live-region}'
	},
	templates: {
		'{display}': template,
	},
	eventTarget: eventTarget,
	messages: {
		empty: () => `No matches found.`,
		showing: () => `Showing {num} {objects}`
	},
	messageBehavior: 'onEmpty'
};
```

<br>

Two specific behaviors with arguments are with messages also exist. First, custom messages can be passed for when a list is empty (`empty`) or has items (`showing`), and these can be strings or template literals wrapped in an anonymous function (`() =>`). This setup is used so that a template literal uses internal properties like `presenter.props.name` and `presenter.state.displaySize` it will not throw an error. An example of this is ``empty: () => `Showing ${presenter.state.displaySize} ${presenter.props.name}.` ``.

<br>

Second, messages can be controlled by the `messageBehavior` property. When set to `always`, the message will always display (also the default). However, if `onEmpty` is passed, messages will only be shown when there are no items.

<br>


## Collection Templates
The presenter must be supplied a template function (identified by a display key) so it knows how to render the collection (only the collection). The basic outline of the function is as follows, using an unordered list as the collection element:

<br>

```javascript
const template = function(data, params) {
	let collection = document.createElement('ul');

	collection.setAttribute(params.attribute, params.id);

	for (const object of data) {
		const node = document.createElement('li');

		//..build each collection item

		collection.appendChild(node);
	}

	return collection;
}
```

<br>

Within this function authors have access to a few parameters, three of which are required:

<br>

```javascript
/**
 * @param {array} data - The array of objects to loop through.
 * @param {number} [params.attribute] - The attribute to ID the collection element.
 * @param {number} [params.id] - The id of the module.
 * @param {number} [params.startingIndex] - The index the loop should start at.
 * @param {number} [params.endingIndex] - The index the loop should end at.
 */
```

<br>

Note that the last two arguments are only useful when the pagination module is in use.


<br>


# Behavior and Usage
## Custom Events for Processing
Beyond the essential conection/update events that the EventTarget interface handles, additional state events exist as well if authors want to add behavior for these stages:

- `data-collection/{id}:render-collection-start`: fires when `renderCollection()` begins
- `data-collection/{id}:render-collection-end`: fires when `renderCollection()` ends

<br>

## Live Region Managers
If there are multiple collections in the DOM, you will need to pass a liveEventManager property to the class, so that no messages get lost in processing. To include this functionality, simply pass the LiveRegionManager class to the presenter:

```javascript
const presenterArgs = {
	liveRegionManager: lrManager
};
```

<br>


## Template Keys
When passed to the class, template keys identify the type of display that should be rendered — for example 'list' or 'grid'. If more than one template is supplied, the first key in the tempalte object will be the default.
