function sortDataCollection(array, state) {
	const result = array.sort((a, b) => {
		for (const { prop, direction } of state) {
			const x = a[prop], y = b[prop];
			let comparison = 0;

			if (typeof(x) === typeof(y)) {
				if (x > y) { comparison = 1; }
				if (x < y) { comparison = -1; }
			} else {
				const empty = v => v == null || v === undefined || v === '';

				if (empty(x) && empty(y)) { comparison = 0 }
				if (empty(x) && !empty(y)) { comparison = 1 }
				if (!empty(x) && empty(y)) { comparison = -1 }
			}

			if (comparison !== 0) {
				return direction === 'asc' ? comparison : -comparison;
			}
		}

		return 0;
	});

	return result;
}

export default sortDataCollection;
