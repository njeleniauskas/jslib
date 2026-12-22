![Static Badge](https://img.shields.io/badge/Version-1.1-%2327B17E)
![Static Badge](https://img.shields.io/badge/Status-Stable-%2327B17E)
---

<br>

# Overview and Use
A `Dialog` handles a single modal or non-modal dialog window.

<br>

At minimum, the `Dialog` class needs a way to identify DOM nodes. And this can be accomplished by passing explicit node-identifying strings to the class, or by passing an ID and relying on the default query selector names used internally.

<br>

```javascript
//an ID-based implementation
const args = {
	id: 'main'
};

//passing in explicit node-identifying strings
const args = {
	strings: {
		control: '[data-trigger="main"]',
		dialog: '.primary-dialog',
		close: '[data-close="main"]'
	}
};
```

<br>

The other requirement for a dialog is that a `controlAttribute` must exist on the dialog control element for the dialog to be openable. This attribute defaults to the default `data-dialog-control`, but is evaluated to allow authors to control when a dialog should open from a trigger — for example, if there is a secondary behavior that should be available without disabling the control entirely.

<br>

By default, a dialog will be moded. However, additional arguments may also be included to change the behavior of the dialog, including making it non-modal, starting in the open state, or including transition classes for CSS animations.

<br>

```javascript
/**
* @param {string} [params.strings.hidden] - The data attribue that identifies the dialog as visible or hidden.
* @param {string} [params.strings.transitionIn] - The class for the opening transition.
* @param {string} [params.strings.transitionOut] - The class for the closing transition.
*
* @param {boolean} params.isModal - Whether the dialog should behave as a modal or non-modal dialog.
* @param {boolean} params.startOpen - Should the dialog start opened or not.
 */
```

<br>

# Opening a dialog
If authors wish, they can prevent a dialog from opening in two ways. Either by adding a `disabled` attribute onto the control, or by not including-or-removing the `controlAttribute` on the dialog control element. This second option also gives authors a way to preserve the same focus target while allowing the functionality of that control to be changed (not just disabled).

<br>

# Custom Events
In addition to these paramaters, if authors need to include specific behaviors for opening or closing a dialog they can pass in functions to accomplish this:

```javascript
const args = {
	functions: {
		onRequestClose: requestCloseFn,
		onRequestCloseError: requestCloseErrorFn,
		dialogOpened: openedFn,
		dialogClosed: closedFnk,
		events: eventsFn,
	}
};
```

<br>

These functions cover the following needs:

- `onRequestClose`: lets authors process this function, and throw an error or abort the operation if needed. Requires the `requestClose` attribute on a close control to trigger; similar to the `closeRequest` method for native `<dialog>` elements.
- `onRequestCloseError`: if an `onRequestClose` fn throws an error, authors can use this function to respond to that error.
- `dialogOpened`: fires after a dialog has opened, allowing additional behaviors to be added.
- `dialogClosed`: fires after a dialog has been closed, allowing additional behaviors to be added.
- `events`: a generic function that authors can use to add additional events to the dialog (event listeners, etc…). This has access to the class itself, so any internal parameters are available for use if needed.

```javascript
const eventFn = (module) => {
	// add custom event listeners here
};
```

<br>

# Aborting onRequestClose
If authors need, the `AbortController` used to abort `onRequestClose` can be exposed externally with the `module.getAbortController()` method. This allows syncrhonization with Dialog-specific abort actions with the correct controller (Escape, normal close, click outside).

<br>

# Animations
If authors wish to animate the opening/closing transitions of the dialog they may do so with CSS. Note that the class will automatically detect the type of transition, and remove class name after that transition/animation ends. A few notes should be made about their behavior:

- The `hidden` attribute should only be used to toggle the display of the dialog.
- The `transitionIn` class is added when the dialog starts to open and is removed when the dialog begins to close.
- The `transitionOut` class is added when the dialog begins to close, and will run for as long as the longest animation on the dialog element.

<br>

# Custom Events
If needed, authors can pass in an `EventTarget` interface to handle custom events.

- `dialog/${module.id}:close`: when dispatched externally, the dialog is closed.

<br>

# Notes
- This class handles closing transitions manually at present, assuming that `@starting-style`, `transition-behavior`, and `overlay` will not broadly usable until ~2028–9 (refactor once available).
- Events tied to children of a dialog are attached to the dialog to avoid DOM mutation issues.
- once better supported, `onRequestClose` may be transitioned to the `<dialog>`'s `requestClose` method.
