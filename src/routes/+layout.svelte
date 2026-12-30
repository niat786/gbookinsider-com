<script lang="ts">
	import { onMount } from 'svelte';
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/styles/liquid-glass.css';
	import { GOOGLEBOOKS } from '#lib/data/googlebooks.js';
	import { PUBLISHED_ARTICLES } from '#lib/data/articles.js';
	import { appState } from '#lib/stores/app.svelte.js';
	import SiteNavbar from '#lib/components/SiteNavbar.svelte';
	import QuickModals from '#lib/components/QuickModals.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => {
		appState.initTheme();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Googlebook Laptop Specs &amp; Comparisons | GBookInsider</title>
	<link rel="alternate" type="text/plain" title="LLMs.txt Index" href="/llms.txt" />
	<link rel="alternate" type="application/json" title="Googlebook Specs JSON" href="/api/googlebooks.json" />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to main content</a>

<SiteNavbar
	theme={appState.theme}
	onToggleTheme={() => appState.toggleTheme()}
	onOpenSearch={() => appState.openSearch()}
	compareCount={appState.compareIds.length}
	onOpenCompare={() => appState.openCompare()}
/>

{@render children()}

{#if appState.compareModels.length > 0}
	<aside class="compare-dock glass-panel-strong" aria-label="Comparison tray">
		<div class="dock-items">
			{#each appState.compareModels as m (m.id)}
				<span class="dock-chip">
					<span>{m.name}</span>
					<button
						type="button"
						class="dock-remove"
						aria-label={`Remove ${m.name} from compare`}
						onclick={() => appState.toggleCompare(m.id)}
					>
						×
					</button>
				</span>
			{/each}
		</div>
		<div class="dock-actions">
			<button
				type="button"
				class="dock-primary-btn"
				onclick={() => appState.openCompare()}
			>
				Quick Compare ({appState.compareModels.length})
			</button>
			<a href="/compare" class="dock-link-btn">Full Page</a>
			<button type="button" class="dock-clear" onclick={() => appState.clearCompare()}>
				Clear
			</button>
		</div>
	</aside>
{/if}

<footer class="site-footer">
	<div class="footer-inner glass-panel">
		<a href="/" class="footer-brand-wrap">
			<span class="footer-logo" aria-hidden="true">
				<svg width="13" height="13" viewBox="0 0 24 24" fill="none">
					<rect x="4" y="5" width="16" height="11" rx="2" stroke="white" stroke-width="2.2" />
					<path d="M2 18.5h20" stroke="white" stroke-width="2.2" stroke-linecap="round" />
				</svg>
			</span>
			<strong class="footer-brand">GBookInsider</strong>
		</a>

		<p class="footer-note">
			Independent Googlebook guide. Not affiliated with Google or any laptop maker. Googlebook is a trademark of Google LLC.
		</p>

		<nav class="footer-links" aria-label="Footer">
			<a href="/compare">Compare</a>
			<a href="/about">About</a>
			<a href="/editorial-policy">Editorial &amp; AI Policy</a>
			<a href="/contact">Contact</a>
			<a href="/privacy">Privacy</a>
			<a href="/cookies">Cookies</a>
			<a href="/terms">Terms</a>
			<a href="/disclaimer">Disclaimer</a>
			<a href="/llms.txt">llms.txt</a>
			<a href="/api/googlebooks.json">JSON Feed</a>
		</nav>
	</div>
</footer>

<QuickModals
	allModels={GOOGLEBOOKS}
	allStories={PUBLISHED_ARTICLES}
	inspectedModel={appState.inspectedModel}
	compareModels={appState.compareModels}
	compareOpen={appState.compareOpen}
	searchOpen={appState.searchOpen}
	compareIds={appState.compareIds}
	onCloseInspect={() => appState.inspectModel(null)}
	onCloseCompare={() => appState.closeCompare()}
	onCloseSearch={() => appState.closeSearch()}
	onSelectModel={(m) => appState.inspectModel(m)}
	onToggleCompare={(id) => appState.toggleCompare(id)}
/>

<style>
	.compare-dock {
		position: fixed;
		inset-block-end: 1rem;
		inset-inline: 0;
		margin-inline: auto;
		inline-size: fit-content;
		max-inline-size: calc(100dvw - 1.5rem);
		z-index: 35;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
		padding: 0.55rem 0.85rem;
		border-radius: var(--radius-pill);
	}

	.dock-items {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.dock-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding-block: 0.28rem;
		padding-inline: 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border-outer);
		font-size: 0.8rem;
		font-weight: 600;
	}

	.dock-remove {
		border: 0;
		background: transparent;
		padding: 0 0.15rem;
		cursor: pointer;
		font-size: 1rem;
		line-height: 1;
		color: var(--ink-muted);
	}

	.dock-actions {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.dock-primary-btn {
		padding-block: 0.42rem;
		padding-inline: 0.9rem;
		border-radius: var(--radius-pill);
		border: 1px solid rgb(255 255 255 / 0.3);
		background: var(--accent-fill);
		color: var(--accent-fill-ink);
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.dock-link-btn {
		padding-block: 0.38rem;
		padding-inline: 0.72rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--glass-border);
		background: var(--glass-surface-strong);
		font-size: 0.8rem;
		font-weight: 600;
	}

	.dock-clear {
		border: 0;
		background: transparent;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--ink-muted);
		cursor: pointer;
	}

	.site-footer {
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block-end: 2rem;
	}

	.footer-inner {
		max-inline-size: 78rem;
		margin-inline: auto;
		padding: 0.85rem 1.25rem;
		border-radius: var(--radius-pill);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.25rem;
	}

	.footer-brand-wrap {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
	}

	.footer-logo {
		display: grid;
		place-items: center;
		inline-size: 1.55rem;
		block-size: 1.55rem;
		border-radius: 7px;
		background: linear-gradient(145deg, #3b82f6 0%, #1d4ed8 100%);
	}

	.footer-brand {
		font-size: 0.92rem;
		font-weight: 800;
	}

	.footer-note {
		margin: 0;
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 0.95rem;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--ink-secondary);
	}

	.footer-links a {
		padding-block: 0.32rem;
	}

	.footer-links a:hover {
		color: var(--accent);
	}

	@media (max-width: 920px) {
		.footer-inner {
			border-radius: var(--radius-lg);
		}
	}
</style>
