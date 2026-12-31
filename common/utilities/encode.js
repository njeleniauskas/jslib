function encode(string) {
	const textarea = document.createElement('textarea');

	textarea.innerHTML = string;
	return textarea.innerHTML;
}

export default encode;
