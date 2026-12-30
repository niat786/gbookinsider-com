<script lang="ts">
	import { PUBLISHED_ARTICLES, type BlogArticle } from '#lib/data/articles.js';
	import { GOOGLEBOOKS } from '#lib/data/googlebooks.js';
	import {
		DEFAULT_OG_IMAGE,
		ROBOTS_INDEX,
		ROBOTS_NOINDEX,
		SITE_NAME,
		SITE_URL
	} from '#lib/seo.js';

	type CategoryFilter = 'All' | BlogArticle['category'];

	let activeCategory = $state<CategoryFilter>('All');

	const categories: CategoryFilter[] = ['All', 'News', 'Review', 'Lab Test', 'Deep Dive'];

	const filteredArticles = $derived(
		activeCategory === 'All'
			? PUBLISHED_ARTICLES
			: PUBLISHED_ARTICLES.filter((a) => a.category === activeCategory)
	);

	const featuredArticle = $derived(filteredArticles[0]);
	const secondaryArticles = $derived(filteredArticles.slice(1));
	const hasPublishedArticles = PUBLISHED_ARTICLES.length > 0;
</script>

<svelte:head>
	<title>Googlebook Guides &amp; Reviews | GBookInsider</title>
	<meta
		name="description"
		content="Googlebook buying guides and reviews from GBookInsider."
	/>
	<meta name="robots" content={hasPublishedArticles ? ROBOTS_INDEX : ROBOTS_NOINDEX} />
	<link rel="canonical" href={`${SITE_URL}/blog`} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Googlebook Guides & Reviews | GBookInsider" />
	<meta
		property="og:description"
		content="Googlebook buying guides and reviews from GBookInsider."
	/>
	<meta property="og:url" content={`${SITE_URL}/blog`} />
	<meta property="og:image" content={DEFAULT_OG_IMAGE} />
</svelte:head>

<main id="main-content" class="blog-shell">
	<header class="blog-hero">
		<div>
			<h1>Guides &amp; reviews</h1>
			<p class="hero-sub">
				Buying guides and, once we have used the laptops, reviews.
			</p>
		</div>

		{#if hasPublishedArticles}
			<div class="category-bar" role="group" aria-label="Filter articles by category">
				{#each categories as cat (cat)}
					<button
						type="button"
						class="glass-pill"
						aria-pressed={activeCategory === cat}
						onclick={() => (activeCategory = cat)}
					>
						{cat}
					</button>
				{/each}
			</div>
		{/if}
	</header>

	{#if !hasPublishedArticles}
		<section class="research-queue glass-panel-strong" aria-label="Upcoming research schedule">
			<h2>Our first guides are on the way</h2>
			<p>
				We are writing guides one laptop at a time. Until then, you can compare all five Googlebooks and see the specs, drawbacks and price source for each.
			</p>
			<div class="queue-actions">
				<a href="/#spec-matrix" class="glass-pill is-active">See all five laptops</a>
				<a href="/compare" class="glass-pill">Compare any three</a>
				<a href="/editorial-policy" class="glass-pill">Read Editorial &amp; AI Policy</a>
			</div>

			<div class="queue-grid">
				{#each GOOGLEBOOKS as m (m.id)}
					<a href={`/devices/${m.slug}`} class="queue-card glass-panel">
						<strong>{m.name}</strong>
						<span class="mono-metric">${m.priceUsd.toLocaleString()} US · {m.siliconFamily}</span>
						<span class="queue-spec">{m.displaySpec}</span>
					</a>
				{/each}
			</div>
		</section>
	{:else}
		{#if featuredArticle}
			<a href={`/blog/${featuredArticle.slug}`} class="featured-card glass-panel-strong">
				<div class="featured-body">
					<div class="meta-row">
						<span class="cat-badge cat-token-news">{featuredArticle.category}</span>
						{#if featuredArticle.metricBadge}
							<span class="metric-pill">{featuredArticle.metricBadge}</span>
						{/if}
						<span class="meta-date">{featuredArticle.date}</span>
					</div>
					<h2>{featuredArticle.title}</h2>
					<p>{featuredArticle.excerpt}</p>
				</div>
			</a>
		{/if}

		<div class="blog-columns">
			<section class="articles-list" aria-label="Published articles">
				{#each secondaryArticles as article (article.id)}
					<a href={`/blog/${article.slug}`} class="article-card glass-panel">
						<div class="meta-row">
							<span class="cat-badge cat-token-news">{article.category}</span>
							<span class="meta-date">{article.date}</span>
						</div>
						<h3>{article.title}</h3>
						<p>{article.excerpt}</p>
					</a>
				{/each}
			</section>
		</div>
	{/if}
</main>

<style>
	.blog-shell {
		max-inline-size: 78rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block: 1.25rem 4.5rem;
		display: grid;
		gap: 1.5rem;
	}

	.blog-hero {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
	}

	.blog-hero h1 {
		margin: 0;
		font-size: clamp(1.85rem, 3.4vw, 2.55rem);
		letter-spacing: -0.03em;
	}

	.hero-sub {
		margin: 0.35rem 0 0;
		color: var(--ink-secondary);
		font-size: 0.95rem;
		max-inline-size: 62ch;
	}

	.category-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.research-queue {
		padding: clamp(1.35rem, 3vw, 2.2rem);
		display: grid;
		gap: 1.1rem;
	}

	.research-queue h2 {
		margin: 0;
		font-size: 1.35rem;
		letter-spacing: -0.02em;
	}

	.research-queue p {
		margin: 0;
		max-inline-size: 68ch;
		color: var(--ink-secondary);
		font-size: 0.94rem;
		line-height: 1.65;
	}

	.queue-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.queue-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 0.85rem;
		margin-block-start: 0.35rem;
	}

	.queue-card {
		padding: 0.95rem 1.05rem;
		display: grid;
		gap: 0.3rem;
		transition: border-color 0.16s ease;
	}

	.queue-card:hover {
		border-color: var(--accent);
	}

	.queue-card strong {
		font-size: 0.95rem;
	}

	.queue-card .mono-metric {
		font-size: 0.78rem;
		color: var(--accent-strong);
		font-weight: 700;
	}

	.queue-spec {
		font-size: 0.8rem;
		color: var(--ink-secondary);
	}

	.featured-card,
	.article-card {
		padding: 1.25rem;
		display: grid;
		gap: 0.5rem;
	}

	.meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.cat-badge {
		padding: 0.16rem 0.55rem;
		border-radius: var(--radius-pill);
		font-weight: 700;
	}

	.articles-list {
		display: grid;
		gap: 0.9rem;
	}
</style>
