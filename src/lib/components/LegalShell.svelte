<script lang="ts">
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';
	import { MISSING_OWNER_FIELDS } from '#lib/site-config.js';

	interface Props {
		title: string;
		subtitle: string;
		updatedAt: string;
		children: Snippet;
	}

	let { title, subtitle, updatedAt, children }: Props = $props();
	const showSetupReminder = import.meta.env.DEV && MISSING_OWNER_FIELDS.length > 0;
	const currentPath = $derived(page.url.pathname);
</script>

<main id="main-content" class="legal-shell">
	<aside class="legal-nav glass-panel" aria-label="Legal & policy documents">
		<h2>Legal &amp; Policies</h2>
		<ul>
			<li>
				<a href="/about" aria-current={currentPath === '/about' ? 'page' : undefined}>
					About &amp; Methodology
				</a>
			</li>
			<li>
				<a
					href="/editorial-policy"
					aria-current={currentPath === '/editorial-policy' ? 'page' : undefined}
				>
					Editorial &amp; AI Policy
				</a>
			</li>
			<li>
				<a href="/contact" aria-current={currentPath === '/contact' ? 'page' : undefined}>
					Contact &amp; Corrections
				</a>
			</li>
			<li>
				<a href="/privacy" aria-current={currentPath === '/privacy' ? 'page' : undefined}>
					Privacy Policy
				</a>
			</li>
			<li>
				<a href="/cookies" aria-current={currentPath === '/cookies' ? 'page' : undefined}>
					Cookie Policy
				</a>
			</li>
			<li>
				<a href="/terms" aria-current={currentPath === '/terms' ? 'page' : undefined}>
					Terms of Use
				</a>
			</li>
			<li>
				<a href="/disclaimer" aria-current={currentPath === '/disclaimer' ? 'page' : undefined}>
					Disclaimer &amp; Affiliate Policy
				</a>
			</li>
		</ul>
	</aside>

	<article class="legal-doc glass-panel-strong">
		<header class="doc-head">
			<h1>{title}</h1>
			<p class="doc-sub">{subtitle}</p>
			<p class="updated-meta">Last updated {updatedAt}</p>
		</header>

		{#if showSetupReminder}
			<p class="setup-reminder">
				Only visible in development. Before launch, fill in <code>src/lib/site-config.ts</code>.
				Still empty: {MISSING_OWNER_FIELDS.join(', ')}.
			</p>
		{/if}

		<div class="doc-body">
			{@render children()}
		</div>
	</article>
</main>

<style>
	.legal-shell {
		max-inline-size: 74rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block: 1.25rem 4.5rem;
		display: grid;
		grid-template-columns: 16.5rem minmax(0, 1fr);
		gap: 1.25rem;
		align-items: start;
	}

	.legal-nav {
		position: sticky;
		inset-block-start: 5.5rem;
		padding: 1.1rem;
	}

	.legal-nav h2 {
		margin: 0 0 0.7rem;
		font-size: 0.88rem;
		color: var(--ink-muted);
	}

	.legal-nav ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.35rem;
	}

	.legal-nav a {
		display: block;
		padding: 0.52rem 0.78rem;
		border-radius: var(--radius-sm);
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--ink-secondary);
		transition: background-color 0.15s ease, color 0.15s ease;
	}

	.legal-nav a:hover {
		background: var(--glass-surface-strong);
		color: var(--ink-primary);
	}

	.legal-nav a[aria-current='page'] {
		background: var(--accent-fill);
		color: var(--accent-fill-ink);
	}

	.legal-doc {
		padding: clamp(1.35rem, 3vw, 2.4rem);
		display: grid;
		gap: 1.4rem;
	}

	.doc-head {
		padding-block-end: 1.15rem;
		border-block-end: 1px solid var(--glass-border-outer);
	}

	.doc-head h1 {
		margin: 0 0 0.4rem;
		font-size: clamp(1.65rem, 3vw, 2.25rem);
		letter-spacing: -0.025em;
	}

	.doc-sub {
		margin: 0;
		color: var(--ink-secondary);
		font-size: 0.96rem;
		max-inline-size: 64ch;
	}

	.updated-meta {
		margin: 0.6rem 0 0;
		font-size: 0.8rem;
		color: var(--ink-muted);
	}

	.setup-reminder {
		margin: 0;
		padding: 0.8rem 1rem;
		border: 1px solid #b45309;
		border-radius: var(--radius-sm);
		font-size: 0.86rem;
	}

	.doc-body :global(section) {
		display: grid;
		gap: 0.7rem;
	}

	.doc-body :global(a) {
		text-decoration: underline;
	}

	.doc-body {
		max-inline-size: 68ch;
		display: grid;
		gap: 1.25rem;
	}

	.doc-body :global(h2) {
		margin: 0.4rem 0 0.35rem;
		font-size: 1.14rem;
		letter-spacing: -0.015em;
	}

	.doc-body :global(p) {
		margin: 0;
		font-size: 0.94rem;
		line-height: 1.72;
		color: var(--ink-secondary);
	}

	.doc-body :global(ul) {
		margin: 0;
		padding-inline-start: 1.2rem;
		display: grid;
		gap: 0.45rem;
		font-size: 0.94rem;
		line-height: 1.65;
		color: var(--ink-secondary);
	}

	@media (max-width: 820px) {
		.legal-shell {
			grid-template-columns: 1fr;
		}
		.legal-nav {
			position: static;
			order: 2;
		}
	}
</style>
