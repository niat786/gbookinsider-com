<script lang="ts">
	import DeviceIllustration from '#lib/components/DeviceIllustration.svelte';
	import {
		DEFAULT_OG_IMAGE,
		ROBOTS_INDEX,
		SITE_NAME,
		SITE_URL,
		buildArticleJsonLd,
		buildBreadcrumbJsonLd,
		serializeJsonLd
	} from '#lib/seo.js';
	import { appState } from '#lib/stores/app.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const canonicalUrl = $derived(`${SITE_URL}/blog/${data.article.slug}`);
	const ogImage = $derived(
		data.article.coverImage ? `${SITE_URL}${data.article.coverImage}` : DEFAULT_OG_IMAGE
	);
	const articleJsonLd = $derived(serializeJsonLd(buildArticleJsonLd(data.article)));
	const breadcrumbJsonLd = $derived(
		serializeJsonLd(
			buildBreadcrumbJsonLd([
				{ name: 'Home', path: '/' },
				{ name: 'Blog', path: '/blog' },
				{ name: data.article.title, path: `/blog/${data.article.slug}` }
			])
		)
	);
</script>

<svelte:head>
	<title>{data.article.title} | GBookInsider</title>
	<meta name="description" content={data.article.excerpt} />
	<meta name="robots" content={ROBOTS_INDEX} />
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:image" content={ogImage} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.article.title} />
	<meta property="og:description" content={data.article.excerpt} />
	<meta property="og:url" content={canonicalUrl} />
	{@html `<script type="application/ld+json">${articleJsonLd}</script>`}
	{@html `<script type="application/ld+json">${breadcrumbJsonLd}</script>`}
</svelte:head>

<main id="main-content" class="article-shell">
	<nav class="breadcrumb" aria-label="Breadcrumb">
		<a href="/">Home</a>
		<span aria-hidden="true">/</span>
		<a href="/blog">Guides</a>
		<span aria-hidden="true">/</span>
		<span aria-current="page">{data.article.category}</span>
	</nav>

	<article class="article-main glass-panel-strong">
		<header class="article-header">
			<div class="meta-row">
				<span
					class={[
						'cat-badge',
						data.article.category === 'Lab Test' && 'cat-token-lab',
						data.article.category === 'Review' && 'cat-token-review',
						data.article.category === 'Deep Dive' && 'cat-token-deep',
						data.article.category === 'News' && 'cat-token-news'
					]}
				>
					{data.article.category}
				</span>
				{#if data.article.metricBadge}
					<span class="metric-pill">{data.article.metricBadge}</span>
				{/if}
				<span class="meta-date">{data.article.date}</span>
			</div>

			<h1>{data.article.title}</h1>
			<p class="article-lead">{data.article.excerpt}</p>

			<div class="byline">
				<div>
					<strong>{data.article.author}</strong>
					<span>{data.article.authorRole}</span>
				</div>
				<span class="mono-metric">{data.article.readMinutes} min read</span>
			</div>
		</header>

		{#if data.article.coverImage}
			<figure class="article-cover">
				<img
					src={data.article.coverImage}
					alt={data.article.title}
					width="1200"
					height="720"
					fetchpriority="high"
				/>
			</figure>
		{/if}

		<section class="takeaways-box" aria-label="Key takeaways">
			<h2>Key takeaways</h2>
			<ul>
				{#each data.article.keyTakeaways as point (point)}
					<li>{point}</li>
				{/each}
			</ul>
		</section>

		<div class="prose-body">
			{#each data.article.sections as sec (sec.heading)}
				<section>
					<h2>{sec.heading}</h2>
					{#each sec.paragraphs as p (p)}
						<p>{p}</p>
					{/each}
				</section>
			{/each}
		</div>

		{#if data.relatedModel}
			<aside class="tested-device-card">
				<div class="tested-visual">
					<DeviceIllustration model={data.relatedModel} />
				</div>
				<div class="tested-info">
					<span class="tested-label">Laptop in this article</span>
					<h3>{data.relatedModel.name}</h3>
					<p>{data.relatedModel.processor} · {data.relatedModel.displaySpec}</p>
					<div class="tested-actions">
						<a href={`/devices/${data.relatedModel.slug}`} class="glass-pill is-active">
							Full Spec Sheet
						</a>
						<button
							type="button"
							class="glass-pill"
							aria-pressed={appState.compareIds.includes(data.relatedModel.id)}
							onclick={() => data.relatedModel && appState.toggleCompare(data.relatedModel.id)}
						>
							{appState.compareIds.includes(data.relatedModel.id) ? 'In Compare' : '+ Add to Compare'}
						</button>
					</div>
				</div>
			</aside>
		{/if}
	</article>

	{#if data.moreArticles.length > 0}
		<section class="more-section" aria-label="More articles">
			<div class="more-head">
				<h2>More from GBookInsider</h2>
				<a href="/blog" class="glass-pill">All Articles</a>
			</div>
			<div class="more-grid">
				{#each data.moreArticles as item (item.id)}
					<a href={`/blog/${item.slug}`} class="more-card glass-panel">
						<span
							class={[
								'cat-badge',
								item.category === 'Lab Test' && 'cat-token-lab',
								item.category === 'Review' && 'cat-token-review',
								item.category === 'Deep Dive' && 'cat-token-deep',
								item.category === 'News' && 'cat-token-news'
							]}
						>{item.category}</span>
						<h3>{item.title}</h3>
						<span class="meta-date">{item.date} · {item.readMinutes} min read</span>
					</a>
				{/each}
			</div>
		</section>
	{/if}
</main>

<style>
	.article-shell {
		max-inline-size: 62rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block: 1rem 4.5rem;
		display: grid;
		gap: 1.35rem;
	}

	.breadcrumb {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.82rem;
		color: var(--ink-muted);
	}

	.breadcrumb a:hover {
		color: var(--accent);
	}

	.article-main {
		padding: clamp(1.35rem, 3.2vw, 2.5rem);
		display: grid;
		gap: 1.5rem;
	}

	.article-header {
		display: grid;
		gap: 0.75rem;
	}

	.meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
	}

	.cat-badge {
		font-weight: 700;
		padding: 0.16rem 0.55rem;
		border-radius: 7px;
	}

	.metric-pill {
		padding: 0.16rem 0.55rem;
		border-radius: 7px;
		background: var(--accent-emerald-soft);
		color: var(--accent-emerald);
		font-weight: 700;
	}

	.meta-date {
		color: var(--ink-muted);
	}

	.article-header h1 {
		margin: 0;
		font-size: clamp(1.65rem, 3.2vw, 2.35rem);
		line-height: 1.15;
		letter-spacing: -0.025em;
	}

	.article-lead {
		margin: 0;
		font-size: 1.02rem;
		color: var(--ink-secondary);
		max-inline-size: 68ch;
	}

	.byline {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-block-start: 0.85rem;
		border-block-start: 1px solid var(--glass-border-outer);
		font-size: 0.84rem;
		color: var(--ink-muted);
	}

	.byline strong {
		color: var(--ink-primary);
		margin-inline-end: 0.45rem;
	}

	.article-cover {
		margin: 0;
		border-radius: var(--radius-lg);
		overflow: clip;
		border: 1px solid var(--glass-border);
	}

	.article-cover img {
		inline-size: 100%;
		block-size: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}

	.takeaways-box {
		padding: 1.15rem 1.3rem;
		border-radius: var(--radius-md);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border);
	}

	.takeaways-box h2 {
		margin: 0 0 0.55rem;
		font-size: 0.96rem;
		color: var(--accent-strong);
	}

	.takeaways-box ul {
		margin: 0;
		padding-inline-start: 1.15rem;
		display: grid;
		gap: 0.42rem;
		font-size: 0.92rem;
		color: var(--ink-primary);
	}

	.prose-body {
		display: grid;
		gap: 1.35rem;
		max-inline-size: 68ch;
	}

	.prose-body h2 {
		margin: 0 0 0.45rem;
		font-size: 1.25rem;
		letter-spacing: -0.02em;
	}

	.prose-body p {
		margin: 0 0 0.85rem;
		font-size: 0.98rem;
		line-height: 1.72;
		color: var(--ink-secondary);
	}

	.tested-device-card {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		gap: 1.1rem;
		align-items: center;
		padding: 1.1rem;
		border-radius: var(--radius-md);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border);
	}

	.tested-label {
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--accent-strong);
	}

	.tested-info h3 {
		margin: 0.2rem 0 0.25rem;
		font-size: 1.15rem;
	}

	.tested-info p {
		margin: 0 0 0.75rem;
		font-size: 0.86rem;
		color: var(--ink-secondary);
	}

	.tested-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.more-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-block-end: 0.85rem;
	}

	.more-head h2 {
		margin: 0;
		font-size: 1.25rem;
	}

	.more-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 0.9rem;
	}

	.more-card {
		padding: 1.05rem;
		display: grid;
		gap: 0.5rem;
		align-content: start;
		transition: border-color 0.15s ease;
	}

	.more-card:hover {
		border-color: var(--accent);
	}

	.more-card h3 {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.32;
	}

	@media (max-width: 640px) {
		.tested-device-card {
			grid-template-columns: 1fr;
		}
	}
</style>
