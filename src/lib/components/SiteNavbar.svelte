<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';

	interface Props {
		theme: 'light' | 'dark';
		onToggleTheme: () => void;
		onOpenSearch: () => void;
		compareCount: number;
		onOpenCompare: () => void;
	}

	let { theme, onToggleTheme, onOpenSearch, compareCount, onOpenCompare }: Props = $props();
	const currentPath = $derived(page.url.pathname);

	let headerEl: HTMLElement | undefined = $state();
	let innerEl: HTMLDivElement | undefined = $state();
	let menuEl: HTMLUListElement | undefined = $state();
	let isWide = $state(false);
	let isMeasuring = $state(false);
	let lastMeasuredWidth = 0;

	function syncNavLayout(force = false) {
		if (!headerEl || !innerEl || !menuEl) return;

		const currentWidth = headerEl.clientWidth;
		if (!force && !isWide && currentWidth <= lastMeasuredWidth) {
			return;
		}
		lastMeasuredWidth = currentWidth;

		const wasOpen =
			!isWide &&
			typeof menuEl.matches === 'function' &&
			(menuEl.matches(':popover-open') || menuEl.classList.contains(':popover-open'));

		isMeasuring = true;
		headerEl.classList.add('is-measuring', 'is-wide');
		menuEl.removeAttribute('popover');

		const fitsInline = innerEl.scrollWidth <= innerEl.clientWidth + 1;

		isWide = fitsInline;
		if (fitsInline) {
			headerEl.classList.add('is-wide');
			menuEl.removeAttribute('popover');
		} else {
			headerEl.classList.remove('is-wide');
			menuEl.setAttribute('popover', 'auto');
			if (wasOpen && typeof menuEl.showPopover === 'function') {
				try {
					menuEl.showPopover();
				} catch {
					// Ignore if already open
				}
			}
		}

		requestAnimationFrame(() => {
			headerEl?.classList.remove('is-measuring');
			isMeasuring = false;
		});
	}

	onMount(() => {
		syncNavLayout(true);

		const ro = new ResizeObserver(() => {
			syncNavLayout(false);
		});

		if (headerEl) ro.observe(headerEl);
		if (menuEl) ro.observe(menuEl);

		const handleKeydown = (e: KeyboardEvent) => {
			const target = e.target as HTMLElement | null;
			const isTyping =
				target &&
				(target.tagName === 'INPUT' ||
					target.tagName === 'TEXTAREA' ||
					target.isContentEditable);
			if (e.key === '/' && !isTyping) {
				e.preventDefault();
				onOpenSearch();
			}
		};

		window.addEventListener('keydown', handleKeydown);

		return () => {
			ro.disconnect();
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<header
	bind:this={headerEl}
	class={['site-header glass-panel', isWide && 'is-wide', isMeasuring && 'is-measuring']}
>
	<div bind:this={innerEl} class="header-inner">
		<a class="site-logo" href="/">
			<span class="logo-mark" aria-hidden="true">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none">
					<rect x="4" y="5" width="16" height="11" rx="2" stroke="white" stroke-width="2" />
					<path d="M2 18.5h20" stroke="white" stroke-width="2" stroke-linecap="round" />
				</svg>
			</span>
			<span class="logo-wordmark">
				<strong>GBook</strong>Insider
			</span>
		</a>

		<nav class="site-nav" aria-label="Primary">
			<button
				class="menu-button glass-pill"
				type="button"
				popovertarget="site-menu"
				popovertargetaction="toggle"
				aria-controls="site-menu"
			>
				<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
					<line x1="4" y1="7" x2="20" y2="7" />
					<line x1="4" y1="12" x2="20" y2="12" />
					<line x1="4" y1="17" x2="20" y2="17" />
				</svg>
				<span>Menu</span>
			</button>

			<ul bind:this={menuEl} id="site-menu" class="site-menu" popover="auto">
				<li><a href="/" aria-current={currentPath === '/' ? 'page' : undefined}>Home</a></li>
				<li><a href="/#finder">Laptop Finder</a></li>
				<li><a href="/compare" aria-current={currentPath === '/compare' ? 'page' : undefined}>Compare</a></li>
				<li><a href="/editorial-policy" aria-current={currentPath === '/editorial-policy' ? 'page' : undefined}>Editorial Policy</a></li>
				<li><a href="/about" aria-current={currentPath === '/about' ? 'page' : undefined}>About</a></li>
			</ul>
		</nav>

		<div class="header-actions">
			<button
				type="button"
				class="search-trigger"
				onclick={onOpenSearch}
				aria-label="Search Googlebooks and specs"
			>
				<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="11" cy="11" r="7" />
					<line x1="20" y1="20" x2="16.2" y2="16.2" />
				</svg>
				<span class="search-label">Search Googlebooks...</span>
			</button>

			{#if compareCount > 0}
				<button
					type="button"
					class="glass-pill is-active compare-nav-btn"
					onclick={onOpenCompare}
					aria-label={`Open side-by-side compare (${compareCount} selected)`}
				>
					<span>Compare</span>
					<span class="count-badge mono-metric">{compareCount}</span>
				</button>
			{/if}

			<button
				type="button"
				class="icon-btn"
				onclick={onToggleTheme}
				aria-label={theme === 'light' ? 'Switch to dark Liquid Glass' : 'Switch to light Liquid Glass'}
				title={theme === 'light' ? 'Dark glass' : 'Light glass'}
			>
				{#if theme === 'light'}
					<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
					</svg>
				{:else}
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
					</svg>
				{/if}
			</button>
		</div>
	</div>
</header>

<style>
	.site-header {
		position: relative;
		z-index: 40;
		inline-size: 100%;
		border-radius: 0;
		border-inline: 0;
		border-block-start: 0;
		outline: 0;
		margin-block-end: 0.75rem;
	}

	.site-header.is-measuring *,
	.site-header.is-measuring *::before,
	.site-header.is-measuring *::after {
		transition: none !important;
	}

	.header-inner {
		max-inline-size: 78rem;
		margin-inline: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-block: 0.65rem;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
	}

	.header-inner > * {
		flex-shrink: 0;
		white-space: nowrap;
	}

	.site-logo {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		padding-inline: 0.25rem;
		font-size: 1.02rem;
		letter-spacing: -0.02em;
	}

	.logo-mark {
		display: grid;
		place-items: center;
		inline-size: 1.95rem;
		block-size: 1.95rem;
		border-radius: 10px;
		background: linear-gradient(145deg, #3b82f6 0%, #1d4ed8 100%);
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.45), 0 6px 14px -4px rgb(37 99 235 / 0.55);
	}

	.logo-wordmark {
		font-weight: 500;
		color: var(--ink-secondary);
	}

	.logo-wordmark strong {
		font-weight: 800;
		color: var(--ink-primary);
	}

	.site-nav {
		display: flex;
		align-items: center;
	}

	.menu-button {
		anchor-name: --menu-button;
	}

	.site-menu {
		position: fixed;
		inset: auto;
		inset-block-start: 4.5rem;
		inset-block-start: anchor(--menu-button bottom);
		inset-inline-end: 1rem;
		inline-size: min(80dvw, 20rem);
		max-inline-size: calc(100dvw - 2rem);
		block-size: fit-content;
		max-block-size: calc(100dvh - 6rem);
		margin-block-start: 0.5rem;
		margin-inline: 0;
		padding: 0.65rem;
		list-style: none;
		border-radius: var(--radius-lg);
		background: var(--glass-surface-strong);
		backdrop-filter: blur(28px) saturate(200%);
		-webkit-backdrop-filter: blur(28px) saturate(200%);
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-inner-rim), var(--glass-shadow-elevated);
		overflow: auto;
		opacity: 0;
		transition-property: opacity, transform, display, overlay;
		transition-duration: 0.2s;
		transition-timing-function: ease-out;
		transition-behavior: allow-discrete;
	}

	.site-menu:is(:popover-open, :global(.\:popover-open)) {
		display: grid;
		gap: 0.2rem;
		opacity: 1;

		@starting-style {
			opacity: 0;
		}
	}

	.site-menu a {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding-block: 0.42rem;
		padding-inline: 0.9rem;
		border-radius: var(--radius-pill);
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--ink-secondary);
		transition: background-color 0.16s ease, color 0.16s ease;
	}

	.site-menu a:hover {
		background: var(--glass-surface-subtle);
		color: var(--ink-primary);
	}

	.site-menu a[aria-current='page'] {
		background: var(--accent-fill);
		color: var(--accent-fill-ink);
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25);
	}

	.site-header.is-wide .menu-button {
		display: none;
	}

	.site-header.is-wide .site-menu {
		position: static;
		display: flex;
		align-items: center;
		gap: 0.25rem;
		inline-size: auto;
		max-inline-size: none;
		block-size: auto;
		max-block-size: none;
		overflow: visible;
		margin: 0;
		padding: 0;
		border: 0;
		background: transparent;
		backdrop-filter: none;
		box-shadow: none;
		opacity: 1;
	}

	.site-header.is-wide .site-menu::backdrop {
		display: none;
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.search-trigger {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding-block: 0.42rem;
		padding-inline: 0.85rem;
		min-inline-size: 11.5rem;
		border-radius: var(--radius-pill);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-inner-rim);
		color: var(--ink-muted);
		font-size: 0.82rem;
		font-weight: 500;
		cursor: pointer;
		transition: border-color 0.16s ease, background-color 0.16s ease;
	}

	.search-trigger:hover {
		background: var(--glass-surface-strong);
		border-color: var(--accent);
		color: var(--ink-primary);
	}

	.icon-btn {
		display: inline-grid;
		place-items: center;
		inline-size: 2.15rem;
		block-size: 2.15rem;
		border-radius: 50%;
		background: var(--glass-surface-strong);
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-inner-rim);
		color: var(--ink-primary);
		cursor: pointer;
		transition: border-color 0.16s ease, transform 0.15s ease;
	}

	.icon-btn:hover {
		border-color: var(--accent);
	}

	.compare-nav-btn {
		padding-block: 0.38rem;
		padding-inline: 0.78rem;
		font-size: 0.82rem;
	}

	.count-badge {
		display: inline-grid;
		place-items: center;
		min-inline-size: 1.2rem;
		block-size: 1.2rem;
		padding-inline: 0.2rem;
		border-radius: 99px;
		background: rgb(255 255 255 / 0.25);
		font-size: 0.74rem;
		font-weight: 700;
	}

	@media (max-width: 640px) {
		.search-trigger {
			min-inline-size: 0;
			padding-inline: 0.6rem;
		}
		.search-label {
			display: none;
		}
	}
</style>
