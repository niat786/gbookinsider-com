<script lang="ts">
	import { BATTERY_NOTE, GOOGLEBOOKS, type GooglebookModel } from '#lib/data/googlebooks.js';
	import {
		DEFAULT_OG_IMAGE,
		ROBOTS_INDEX,
		SITE_NAME,
		SITE_URL,
		buildBreadcrumbJsonLd,
		buildWebPageJsonLd,
		serializeJsonLd
	} from '#lib/seo.js';
	import { appState } from '#lib/stores/app.svelte.js';
	import DeviceIllustration from '#lib/components/DeviceIllustration.svelte';

	const initialSlots = [
		appState.compareIds[0] ?? 'acer-googlebook-14',
		appState.compareIds[1] ?? 'dell-xps-googlebook',
		appState.compareIds[2] ?? 'asus-googlebook-14'
	];

	let slotIds = $state<string[]>(initialSlots);
	const compareTitle = 'Compare Any Three Googlebooks Side by Side | GBookInsider';
	const compareDescription =
		'Pick any three Googlebooks and compare US price, claimed battery life, weight, screen, chip, memory and ports side by side.';
	const compareJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'WebPage',
			title: compareTitle,
			description: compareDescription,
			path: '/compare'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Compare', path: '/compare' }
		])
	);

	const selectedModels = $derived(
		slotIds
			.map((id) => GOOGLEBOOKS.find((m) => m.id === id))
			.filter((m): m is GooglebookModel => Boolean(m))
	);

	const bestPrice = $derived(Math.min(...selectedModels.map((m) => m.priceUsd)));
	const bestBattery = $derived(Math.max(...selectedModels.map((m) => m.batteryHours)));
	const lightest = $derived(Math.min(...selectedModels.map((m) => m.weightGrams)));
	const bestNpu = $derived(Math.max(...selectedModels.map((m) => m.npuTops)));

	function updateSlot(index: number, nextId: string) {
		slotIds = slotIds.map((id, i) => (i === index ? nextId : id));
	}
</script>

<svelte:head>
	<title>{compareTitle}</title>
	<meta name="description" content={compareDescription} />
	<meta name="robots" content={ROBOTS_INDEX} />
	<link rel="canonical" href={`${SITE_URL}/compare`} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={compareTitle} />
	<meta property="og:description" content={compareDescription} />
	<meta property="og:url" content={`${SITE_URL}/compare`} />
	<meta property="og:image" content={DEFAULT_OG_IMAGE} />
	<meta name="twitter:card" content="summary_large_image" />
	{@html `<script type="application/ld+json">${compareJsonLd}</script>`}
	{@html `<script type="application/ld+json">${breadcrumbJsonLd}</script>`}
</svelte:head>

<main id="main-content" class="compare-shell">
	<header class="compare-head">
		<div>
			<h1>Compare Googlebooks</h1>
			<p class="sub">
				Pick any three laptops. The best value in each row is shown in green.
			</p>
		</div>
	</header>

	<section class="picker-bar glass-panel" aria-label="Choose models to compare">
		{#each slotIds as currentId, idx (idx)}
			<div class="picker-slot">
				<label for={`compare-slot-${idx}`}>Device {idx + 1}</label>
				<select
					id={`compare-slot-${idx}`}
					value={currentId}
					onchange={(e) => updateSlot(idx, (e.currentTarget as HTMLSelectElement).value)}
				>
					{#each GOOGLEBOOKS as m (m.id)}
						<option value={m.id}>{m.name} (${m.priceUsd.toLocaleString()})</option>
					{/each}
				</select>
			</div>
		{/each}
	</section>

	<div class="compare-columns">
		{#each selectedModels as m, idx (`${idx}-${m.id}`)}
			<article class="compare-card glass-panel-strong">
				<div class="card-top">
					<DeviceIllustration model={m} />
					<h2>
						<a href={`/devices/${m.slug}`}>{m.name}</a>
					</h2>
					<p class="card-sub">{m.tagline}</p>
				</div>

				<ul class="metric-list">
					<li class={[m.priceUsd === bestPrice && 'is-winner']}>
						<span>Starting Price (US)</span>
						<strong class="mono-metric">${m.priceUsd.toLocaleString()}</strong>
					</li>
					<li class={[m.batteryHours === bestBattery && 'is-winner']}>
						<span>Claimed Battery</span>
						<strong class="mono-metric">{m.batteryClaim}</strong>
					</li>
					<li class={[m.weightGrams === lightest && 'is-winner']}>
						<span>Weight</span>
						<strong class="mono-metric">{m.weightDisplay}</strong>
					</li>
					<li class={[m.npuTops === bestNpu && 'is-winner']}>
						<span>AI speed (NPU)</span>
						<strong class="mono-metric">Up to {m.npuTops} TOPS</strong>
					</li>
					<li>
						<span>Screen</span>
						<strong>{m.displaySpec}</strong>
					</li>
					<li>
						<span>Chip</span>
						<strong>{m.processor}</strong>
					</li>
					<li>
						<span>Memory &amp; Storage</span>
						<strong>{m.ramOptions} · {m.storageOptions}</strong>
					</li>
					<li>
						<span>Design</span>
						<strong>{m.formFactorDetail}</strong>
					</li>
					<li>
						<span>Security</span>
						<strong>{m.securityChip}</strong>
					</li>
					<li>
						<span>Ports</span>
						<strong>{m.ports}</strong>
					</li>
				</ul>

				<a href={`/devices/${m.slug}`} class="glass-pill is-active full-spec-link">
					See full specs
				</a>
			</article>
		{/each}
	</div>

	<p class="compare-note">{BATTERY_NOTE} Prices are US list prices.</p>
</main>

<style>
	.compare-note {
		margin: 1rem 0 0;
		font-size: 0.82rem;
		color: var(--ink-muted);
	}

	.compare-shell {
		max-inline-size: 78rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block: 1.25rem 4.5rem;
		display: grid;
		gap: 1.35rem;
	}

	.compare-head h1 {
		margin: 0;
		font-size: clamp(1.85rem, 3.4vw, 2.55rem);
		letter-spacing: -0.03em;
	}

	.sub {
		margin: 0.35rem 0 0;
		color: var(--ink-secondary);
		font-size: 0.95rem;
	}

	.picker-bar {
		padding: 1rem;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.85rem;
	}

	.picker-slot {
		display: grid;
		gap: 0.35rem;
	}

	.picker-slot label {
		font-size: 0.78rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.picker-slot select {
		padding: 0.6rem 0.85rem;
		border-radius: var(--radius-md);
		border: 1px solid var(--glass-border);
		outline: 1px solid var(--glass-border-outer);
		background: var(--glass-surface-strong);
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
	}

	.compare-columns {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
		align-items: start;
	}

	.compare-card {
		padding: 1.15rem;
		display: grid;
		gap: 0.95rem;
	}

	.card-top {
		display: grid;
		gap: 0.45rem;
	}

	.card-top h2 {
		margin: 0.25rem 0 0;
		font-size: 1.15rem;
	}

	.card-top h2 a:hover {
		color: var(--accent);
	}

	.card-sub {
		margin: 0;
		font-size: 0.82rem;
		color: var(--ink-secondary);
	}

	.metric-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		border-block-start: 1px solid var(--glass-border-outer);
	}

	.metric-list li {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
		padding: 0.56rem 0.55rem;
		border-block-end: 1px solid var(--glass-border-outer);
		font-size: 0.84rem;
	}

	.metric-list li span {
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.metric-list li.is-winner {
		background: var(--accent-emerald-soft);
		border-radius: 6px;
	}

	.metric-list li.is-winner strong {
		color: var(--accent-emerald);
	}

	.full-spec-link {
		justify-content: center;
	}

	@media (max-width: 900px) {
		.picker-bar,
		.compare-columns {
			grid-template-columns: 1fr;
		}
	}
</style>
