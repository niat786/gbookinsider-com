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

<footer class="site-footer glass-panel">
	<div class="footer-inner">
		<div class="footer-top">
			<div class="footer-brand-col">
				<a href="/" class="footer-brand-wrap">
					<span class="footer-logo" aria-hidden="true">
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none">
							<rect x="4" y="5" width="16" height="11" rx="2" stroke="white" stroke-width="2.2" />
							<path d="M2 18.5h20" stroke="white" stroke-width="2.2" stroke-linecap="round" />
						</svg>
					</span>
					<strong class="footer-brand">GBook<span>Insider</span></strong>
				</a>
				<p class="footer-summary">
					Verified Googlebook specifications, US list prices, and side-by-side hardware comparisons.
				</p>
			</div>

			<nav class="footer-menus" aria-label="Footer">
				<div class="footer-col">
					<h2>Googlebooks</h2>
					<ul>
						{#each GOOGLEBOOKS as model (model.id)}
							<li><a href={`/devices/${model.slug}`}>{model.name}</a></li>
						{/each}
					</ul>
				</div>

				<div class="footer-col">
					<h2>Publication</h2>
					<ul>
						<li><a href="/compare">Compare Models</a></li>
						<li><a href="/about">About</a></li>
						<li><a href="/editorial-policy">Editorial Policy</a></li>
						<li><a href="/contact">Contact &amp; Corrections</a></li>
					</ul>
				</div>

				<div class="footer-col">
					<h2>Legal</h2>
					<ul>
						<li><a href="/privacy">Privacy Policy</a></li>
						<li><a href="/cookies">Cookie Policy</a></li>
						<li><a href="/terms">Terms of Use</a></li>
						<li><a href="/disclaimer">Disclaimer</a></li>
					</ul>
				</div>
			</nav>
		</div>

		<div class="footer-bottom">
			<p class="footer-note">
				Independent Googlebook guide. Not affiliated with Google or any laptop maker. Googlebook is a trademark of Google LLC.
			</p>
			<p class="footer-copy">© 2026 GBookInsider</p>
		</div>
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
		border-radius: var(--radius-lg);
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
		inline-size: 100%;
		border-radius: 0;
		border-inline: 0;
		border-block-end: 0;
		outline: 0;
		margin-block-start: 1.5rem;
	}

	.footer-inner {
		max-inline-size: 78rem;
		margin-inline: auto;
		padding-block: clamp(1.5rem, 3vw, 2.25rem);
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		display: grid;
		gap: 1.65rem;
	}

	.footer-top {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 2fr);
		gap: 1.75rem 2.5rem;
		align-items: start;
	}

	.footer-brand-col {
		display: grid;
		gap: 0.65rem;
		justify-items: start;
	}

	.footer-brand-wrap {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
	}

	.footer-logo {
		display: grid;
		place-items: center;
		inline-size: 1.85rem;
		block-size: 1.85rem;
		border-radius: 9px;
		background: linear-gradient(145deg, #3b82f6 0%, #1d4ed8 100%);
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.4), 0 6px 14px -4px rgb(37 99 235 / 0.45);
	}

	.footer-brand {
		font-size: 1.02rem;
		font-weight: 800;
		letter-spacing: -0.02em;
		color: var(--ink-primary);
	}

	.footer-brand span {
		font-weight: 500;
		color: var(--ink-secondary);
	}

	.footer-summary {
		margin: 0;
		max-inline-size: 32ch;
		font-size: 0.84rem;
		line-height: 1.55;
		color: var(--ink-secondary);
	}

	.footer-menus {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem 1.75rem;
	}

	.footer-col h2 {
		margin: 0 0 0.65rem;
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.footer-col ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.2rem;
	}

	.footer-col a {
		display: inline-block;
		padding-block: 0.24rem;
		font-size: 0.84rem;
		font-weight: 600;
		color: var(--ink-secondary);
		transition: color 0.15s ease;
	}

	.footer-col a:hover {
		color: var(--accent);
	}

	.footer-bottom {
		padding-block-start: 1.15rem;
		border-block-start: 1px solid var(--glass-border-outer);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1.25rem;
	}

	.footer-note {
		margin: 0;
		font-size: 0.78rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.footer-copy {
		margin: 0;
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--ink-muted);
		white-space: nowrap;
	}

	@media (max-width: 860px) {
		.footer-top {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 560px) {
		.footer-menus {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
