# Overview
The `DataCollectionSorter` class handles sorting the collection based on how other modules have prepared the live collection.

<br>

There are a few requirements to set this class up properly, including passing an `id` and `EventTarget` interface.

```javascript
const sorter = new DataCollectionSorter({
	id: 'collection-id',
	eventTarget: eventTargetInterface
});
```

<br>

# Sort params
If authors are setting up a collection to be initially rendered on the front-end, the sorting class will need initial sort values to work correctly. In this instance, authors will need to pass a custom `getState` function that returns both the `prop` and `direction` values in order to be referenced correctly.

```javascript
const args {
	functions: {
		getState: () => {
			//get the array data somehow

			return state; //array of {prop, direction} objects
		}
	}
}
```

<br>

During operation, the sorter class also needs to update sort params. In this situation, authors can use the custom event `data-collection-sorter/{id}:update-sort-params` to update these properties as they change. Note that doing so will call a `process-collection` event and re-render the collection.

```javascript
eventTarget.dispatchEvent(new CustomEvent('data-collection-sorter/{id}:update-sort-params', {
	detail: {
		state
	}
}));
```
