// Runs before first paint so the page never flashes the wrong theme.
(function () {
	var saved = null;
	try {
		saved = localStorage.getItem('gbi-theme');
	} catch (e) {
		// Storage can be blocked; fall back to the system setting.
	}
	var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
	document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
