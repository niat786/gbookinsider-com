import { GOOGLEBOOKS, type GooglebookModel } from '#lib/data/googlebooks.js';

class AppState {
	theme = $state<'light' | 'dark'>('light');
	compareIds = $state<string[]>([]);
	inspectedModel = $state<GooglebookModel | null>(null);
	compareOpen = $state(false);
	searchOpen = $state(false);

	compareModels = $derived(
		this.compareIds
			.map((id) => GOOGLEBOOKS.find((m) => m.id === id))
			.filter((m): m is GooglebookModel => Boolean(m))
	);

	toggleTheme() {
		this.theme = this.theme === 'light' ? 'dark' : 'light';
		if (typeof document !== 'undefined') {
			document.documentElement.dataset.theme = this.theme;
			try {
				localStorage.setItem('gbi-theme', this.theme);
			} catch {
				// Storage can be blocked; the choice then lasts until reload.
			}
		}
	}

	/** static/theme.js has already picked the theme before first paint. */
	initTheme() {
		if (typeof document !== 'undefined') {
			this.theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
		}
	}

	toggleCompare(id: string) {
		if (this.compareIds.includes(id)) {
			this.compareIds = this.compareIds.filter((item) => item !== id);
		} else if (this.compareIds.length < 3) {
			this.compareIds = [...this.compareIds, id];
		} else {
			this.compareIds = [...this.compareIds.slice(1), id];
		}
	}

	clearCompare() {
		this.compareIds = [];
	}

	inspectModel(model: GooglebookModel | null) {
		this.inspectedModel = model;
	}

	openCompare() {
		this.compareOpen = true;
	}

	closeCompare() {
		this.compareOpen = false;
	}

	openSearch() {
		this.searchOpen = true;
	}

	closeSearch() {
		this.searchOpen = false;
	}
}

export const appState = new AppState();
