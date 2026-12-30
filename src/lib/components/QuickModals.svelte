<script lang="ts">
	import { onMount } from 'svelte';
	import type { BlogArticle } from '#lib/data/articles.js';
	import type { GooglebookModel } from '#lib/data/googlebooks.js';
	import DeviceIllustration from './DeviceIllustration.svelte';

	interface Props {
		allModels: GooglebookModel[];
		allStories: BlogArticle[];
		inspectedModel: GooglebookModel | null;
		compareModels: GooglebookModel[];
		compareOpen: boolean;
		searchOpen: boolean;
		compareIds: string[];
		onCloseInspect: () => void;
		onCloseCompare: () => void;
		onCloseSearch: () => void;
		onSelectModel: (model: GooglebookModel) => void;
		onToggleCompare: (id: string) => void;
	}

	let {
		allModels,
		allStories,
		inspectedModel,
		compareModels,
		compareOpen,
		searchOpen,
		compareIds,
		onCloseInspect,
		onCloseCompare,
		onCloseSearch,
		onSelectModel,
		onToggleCompare
	}: Props = $props();

	let specDialog: HTMLDialogElement | undefined = $state();
	let compareDialog: HTMLDialogElement | undefined = $state();
	let searchDialog: HTMLDialogElement | undefined = $state();
	let searchQuery = $state('');

	let supportsDisplayTransition: boolean | undefined;

	function canTransitionDisplay(): boolean {
		if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
		if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
			return false;
		}
		const probe = document.createElement('div');
		probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
		document.body.appendChild(probe);
		getComputedStyle(probe).display;
		probe.style.display = 'none';
		supportsDisplayTransition = getComputedStyle(probe).display === 'block';
		probe.remove();
		return supportsDisplayTransition;
	}

	function supportsTopLayerExit(): boolean {
		return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
	}

	async function closeTopLayer(dialog: HTMLDialogElement | undefined) {
		if (!dialog || !dialog.open) return;
		if (!supportsTopLayerExit()) {
			dialog.setAttribute('data-closing', '');
			const animations = dialog.getAnimations({ subtree: true });
			if (animations.length > 0) {
				await Promise.race([
					Promise.allSettled(animations.map((a) => a.finished)),
					new Promise((r) => setTimeout(r, 400))
				]);
			}
			if (!dialog.hasAttribute('data-closing')) return;
			dialog.removeAttribute('data-closing');
		}
		dialog.close();
	}

	// Sync modal state with native showModal()
	$effect(() => {
		if (inspectedModel && specDialog && !specDialog.open) {
			specDialog.showModal();
		} else if (!inspectedModel && specDialog?.open) {
			closeTopLayer(specDialog);
		}
	});

	$effect(() => {
		if (compareOpen && compareDialog && !compareDialog.open) {
			compareDialog.showModal();
		} else if (!compareOpen && compareDialog?.open) {
			closeTopLayer(compareDialog);
		}
	});

	$effect(() => {
		if (searchOpen && searchDialog && !searchDialog.open) {
			searchQuery = '';
			searchDialog.showModal();
		} else if (!searchOpen && searchDialog?.open) {
			closeTopLayer(searchDialog);
		}
	});

	// Fallback for browsers without <dialog closedby="any"> (modern-web-guidance: dialog)
	onMount(() => {
		const dialogs = [specDialog, compareDialog, searchDialog].filter(
			(d): d is HTMLDialogElement => Boolean(d)
		);

		const cleanups: Array<() => void> = [];

		if (!('closedBy' in HTMLDialogElement.prototype)) {
			const isOutside = (e: PointerEvent, dialog: HTMLDialogElement) => {
				const r = dialog.getBoundingClientRect();
				return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
			};
			for (const dialog of dialogs) {
				let pressedOutside = false;
				const onDown = (e: PointerEvent) => {
					pressedOutside = isOutside(e, dialog);
				};
				const onUp = (e: PointerEvent) => {
					if (pressedOutside && isOutside(e, dialog)) {
						closeTopLayer(dialog);
					}
				};
				dialog.addEventListener('pointerdown', onDown);
				dialog.addEventListener('pointerup', onUp);
				cleanups.push(() => {
					dialog.removeEventListener('pointerdown', onDown);
					dialog.removeEventListener('pointerup', onUp);
				});
			}
		}

		// Route cancel (Esc) through top-layer exit helper on browsers needing fallback
		for (const dialog of dialogs) {
			const onCancel = (e: Event) => {
				if (!supportsTopLayerExit()) {
					e.preventDefault();
					closeTopLayer(dialog);
				}
			};
			dialog.addEventListener('cancel', onCancel);
			cleanups.push(() => dialog.removeEventListener('cancel', onCancel));
		}

		return () => {
			for (const fn of cleanups) fn();
		};
	});

	const filteredModels = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return allModels;
		return allModels.filter(
			(m) =>
				m.name.toLowerCase().includes(q) ||
				m.brandName.toLowerCase().includes(q) ||
				m.processor.toLowerCase().includes(q) ||
				m.displaySpec.toLowerCase().includes(q) ||
				m.formFactor.toLowerCase().includes(q)
		);
	});

	const filteredStories = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return allStories.slice(0, 3);
		return allStories.filter(
			(s) => s.title.toLowerCase().includes(q) || s.excerpt.toLowerCase().includes(q)
		);
	});

	const bestBattery = $derived(
		compareModels.length > 1 ? Math.max(...compareModels.map((m) => m.batteryHours)) : -1
	);
	const lightestWeight = $derived(
		compareModels.length > 1 ? Math.min(...compareModels.map((m) => m.weightGrams)) : -1
	);
	const bestPrice = $derived(
		compareModels.length > 1 ? Math.min(...compareModels.map((m) => m.priceUsd)) : -1
	);
</script>

<!-- 1. Full Spec Sheet Modal Dialog -->
<dialog
	bind:this={specDialog}
	id="spec-dialog"
	class="glass-modal"
	{...({ closedby: 'any' } as Record<string, string>)}
	aria-labelledby="spec-dialog-title"
	onclose={() => {
		if (specDialog) specDialog.returnValue = '';
		onCloseInspect();
	}}
>
	{#if inspectedModel}
		<div class="modal-shell">
			<header class="modal-head">
				<div>
					<span class="status-pill">{inspectedModel.releaseStatus} · {inspectedModel.announced}</span>
					<h2 id="spec-dialog-title">{inspectedModel.name}</h2>
					<p class="modal-tagline">{inspectedModel.tagline}</p>
				</div>
				<button
					type="button"
					class="close-btn glass-pill"
					onclick={() => closeTopLayer(specDialog)}
					aria-label="Close specification sheet"
				>
					Close
				</button>
			</header>

			<div class="spec-overview">
				<div class="spec-visual">
					<DeviceIllustration model={inspectedModel} />
				</div>
				<div class="spec-kpis">
					<div class="kpi-tile">
						<span class="kpi-label">Starting Price (US)</span>
						<strong class="mono-metric">${inspectedModel.priceUsd.toLocaleString()}</strong>
					</div>
					<div class="kpi-tile">
						<span class="kpi-label">NPU</span>
						<strong class="mono-metric">Up to {inspectedModel.npuTops} TOPS</strong>
					</div>
					<div class="kpi-tile">
						<span class="kpi-label">Claimed Battery</span>
						<strong class="mono-metric">{inspectedModel.batteryClaim}</strong>
					</div>
					<div class="kpi-tile">
						<span class="kpi-label">Weight</span>
						<strong class="mono-metric">{inspectedModel.weightDisplay}</strong>
					</div>
				</div>
			</div>

			<dl class="spec-dl">
				<div><dt>Processor &amp; NPU</dt><dd>{inspectedModel.processor} · <span class="mono-metric">Up to {inspectedModel.npuTops} TOPS</span></dd></div>
				<div><dt>Display</dt><dd>{inspectedModel.displaySpec}</dd></div>
				<div><dt>Memory &amp; Storage</dt><dd>{inspectedModel.ramOptions} · {inspectedModel.storageOptions}</dd></div>
				<div><dt>Form Factor</dt><dd>{inspectedModel.formFactorDetail}</dd></div>
				<div><dt>Security</dt><dd>{inspectedModel.securityChip}</dd></div>
				<div><dt>Ports &amp; I/O</dt><dd>{inspectedModel.ports}</dd></div>
				<div><dt>Operating System</dt><dd>{inspectedModel.osVersion}</dd></div>
				<div>
					<dt>Official Page</dt>
					<dd>
						<a href={inspectedModel.officialUrl} target="_blank" rel="noopener noreferrer">
							{inspectedModel.officialLabel}
						</a>
					</dd>
				</div>
			</dl>

			<footer class="modal-foot">
				<a
					href={`/devices/${inspectedModel.slug}`}
					class="glass-pill"
					onclick={() => closeTopLayer(specDialog)}
				>
					Full Spec Page
				</a>
				<button
					type="button"
					class={['glass-pill', compareIds.includes(inspectedModel.id) && 'is-active']}
					aria-pressed={compareIds.includes(inspectedModel.id)}
					onclick={() => onToggleCompare(inspectedModel.id)}
				>
					{compareIds.includes(inspectedModel.id) ? 'Selected for Compare' : '+ Add to Compare'}
				</button>
				<button
					type="button"
					class="glass-pill"
					onclick={() => closeTopLayer(specDialog)}
				>
					Done
				</button>
			</footer>
		</div>
	{/if}
</dialog>

<!-- 2. Side-by-Side Compare Modal Dialog -->
<dialog
	bind:this={compareDialog}
	id="compare-dialog"
	class="glass-modal compare-modal"
	{...({ closedby: 'any' } as Record<string, string>)}
	aria-labelledby="compare-dialog-title"
	onclose={() => {
		if (compareDialog) compareDialog.returnValue = '';
		onCloseCompare();
	}}
>
	<div class="modal-shell">
		<header class="modal-head">
			<div>
				<h2 id="compare-dialog-title">Compare Googlebooks</h2>
				<p class="modal-tagline">The best value in each row is shown in green.</p>
			</div>
			<button
				type="button"
				class="close-btn glass-pill"
				onclick={() => closeTopLayer(compareDialog)}
				aria-label="Close comparison"
			>
				Close
			</button>
		</header>

		{#if compareModels.length === 0}
			<p class="empty-msg">Select up to 3 Googlebooks from the list or table to compare them.</p>
		{:else}
			<div class="compare-grid" style={`--cols: ${compareModels.length}`}>
				{#each compareModels as m (m.id)}
					<article class="compare-col">
						<div class="compare-col-head">
							<DeviceIllustration model={m} />
							<h3>{m.name}</h3>
							<button
								type="button"
								class="remove-link"
								onclick={() => onToggleCompare(m.id)}
							>
								Remove
							</button>
						</div>
						<ul class="compare-rows">
							<li class={[m.priceUsd === bestPrice && 'winner']}>
								<span>Price (US)</span>
								<strong class="mono-metric">${m.priceUsd.toLocaleString()}</strong>
							</li>
							<li class={[m.batteryHours === bestBattery && 'winner']}>
								<span>Claimed Battery</span>
								<strong class="mono-metric">Up to {m.batteryHours} hrs</strong>
							</li>
							<li class={[m.weightGrams === lightestWeight && 'winner']}>
								<span>Weight</span>
								<strong class="mono-metric">{m.weightDisplay}</strong>
							</li>
							<li>
								<span>Chip</span>
								<strong>{m.siliconFamily}</strong>
							</li>
							<li>
								<span>AI speed (NPU)</span>
								<strong class="mono-metric">{m.npuTops} TOPS</strong>
							</li>
							<li>
								<span>Display</span>
								<strong>{m.displaySizeInches}" {m.refreshHz}Hz</strong>
							</li>
							<li>
								<span>Memory</span>
								<strong>{m.ramOptions}</strong>
							</li>
							<li>
								<span>Design</span>
								<strong>{m.formFactor}</strong>
							</li>
						</ul>
					</article>
				{/each}
			</div>
		{/if}
	</div>
</dialog>

<!-- 3. Instant Search Modal Dialog -->
<dialog
	bind:this={searchDialog}
	id="search-dialog"
	class="glass-modal search-modal"
	{...({ closedby: 'any' } as Record<string, string>)}
	aria-labelledby="search-dialog-title"
	onclose={() => {
		if (searchDialog) searchDialog.returnValue = '';
		onCloseSearch();
	}}
>
	<div class="modal-shell">
		<header class="modal-head">
			<h2 id="search-dialog-title" class="search-title">Search GBookInsider</h2>
			<button
				type="button"
				class="close-btn glass-pill"
				onclick={() => closeTopLayer(searchDialog)}
				aria-label="Close search"
			>
				Close
			</button>
		</header>

		<div class="search-input-wrap">
			<label for="global-search-input" class="sr-only">Search Googlebook models, chips, and reviews</label>
			<!-- svelte-ignore a11y_autofocus -->
			<input
				id="global-search-input"
				type="search"
				bind:value={searchQuery}
				placeholder="Try Snapdragon, OLED, Acer or XPS"
				autocomplete="off"
				autofocus
			/>
		</div>

		<div class="search-results">
			<div class="result-group">
				<h3>Laptops ({filteredModels.length})</h3>
				{#if filteredModels.length === 0}
					<p class="empty-msg">No Googlebook matched "{searchQuery}". Try searching by brand or chipset.</p>
				{:else}
					<ul class="result-list">
						{#each filteredModels as m (m.id)}
							<li>
								<button
									type="button"
									class="result-item"
									onclick={() => {
										closeTopLayer(searchDialog);
										onSelectModel(m);
									}}
								>
									<div>
										<strong>{m.name}</strong>
										<span>{m.processor} · {m.displaySpec}</span>
									</div>
									<span class="mono-metric">${m.priceUsd}</span>
								</button>
							</li>
						{/each}
					</ul>
				{/if}
			</div>

			{#if filteredStories.length > 0}
				<div class="result-group">
					<h3>Guides &amp; reviews</h3>
					<ul class="result-list">
						{#each filteredStories as story (story.id)}
							<li>
								<a
									href={`/blog/${story.slug}`}
									class="result-item"
									onclick={() => closeTopLayer(searchDialog)}
								>
									<div>
										<strong>{story.title}</strong>
										<span>{story.category} · {story.date}</span>
									</div>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>
	</div>
</dialog>

<style>
	.modal-shell {
		padding: clamp(1.1rem, 2.5vw, 1.85rem);
		display: grid;
		gap: 1.25rem;
	}

	.modal-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
	}

	.modal-head h2 {
		margin: 0.25rem 0 0;
		font-size: clamp(1.3rem, 2.2vw, 1.7rem);
		letter-spacing: -0.025em;
	}

	.search-title {
		margin: 0 !important;
	}

	.status-pill {
		display: inline-block;
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--accent-strong);
		background: var(--accent-soft);
		padding-block: 0.18rem;
		padding-inline: 0.65rem;
		border-radius: var(--radius-pill);
	}

	.modal-tagline {
		margin: 0.3rem 0 0;
		color: var(--ink-secondary);
		font-size: 0.92rem;
	}

	.spec-overview {
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
		gap: 1rem;
		align-items: center;
	}

	.spec-kpis {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.kpi-tile {
		padding: 0.85rem;
		border-radius: var(--radius-md);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border-outer);
	}

	.kpi-label {
		display: block;
		font-size: 0.76rem;
		color: var(--ink-muted);
	}

	.kpi-tile strong {
		display: block;
		margin-block-start: 0.2rem;
		font-size: 1.15rem;
	}

	.spec-dl {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 0.65rem;
	}

	.spec-dl > div {
		padding: 0.75rem 0.9rem;
		border-radius: var(--radius-sm);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border-outer);
	}

	.spec-dl dt {
		font-size: 0.76rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.spec-dl dd {
		margin: 0.2rem 0 0;
		font-size: 0.9rem;
		font-weight: 600;
	}

	.modal-foot {
		display: flex;
		justify-content: flex-end;
		gap: 0.6rem;
		padding-block-start: 0.4rem;
		border-block-start: 1px solid var(--glass-border-outer);
	}

	.compare-modal {
		inline-size: min(95dvw, 68rem);
	}

	.compare-grid {
		display: grid;
		grid-template-columns: repeat(var(--cols, 2), minmax(14rem, 1fr));
		gap: 0.9rem;
		overflow-x: auto;
	}

	.compare-col {
		padding: 0.9rem;
		border-radius: var(--radius-md);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border-outer);
	}

	.compare-col-head {
		display: grid;
		gap: 0.5rem;
		margin-block-end: 0.75rem;
	}

	.compare-col-head h3 {
		margin: 0;
		font-size: 1.05rem;
	}

	.remove-link {
		justify-self: start;
		border: 0;
		padding: 0;
		background: transparent;
		font-size: 0.8rem;
		color: var(--ink-muted);
		cursor: pointer;
		text-decoration: underline;
	}

	.compare-rows {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.35rem;
	}

	.compare-rows li {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		padding: 0.48rem 0.6rem;
		border-radius: 8px;
		font-size: 0.85rem;
		background: var(--glass-surface);
	}

	.compare-rows li span {
		color: var(--ink-muted);
	}

	.compare-rows li.winner {
		background: var(--accent-emerald-soft);
		color: var(--accent-emerald);
	}

	.search-modal {
		inline-size: min(94dvw, 44rem);
	}

	.search-input-wrap input {
		inline-size: 100%;
		padding: 0.85rem 1.05rem;
		border-radius: var(--radius-md);
		border: 1px solid var(--glass-border);
		background: var(--glass-surface);
		font-size: 1rem;
	}

	.search-results {
		display: grid;
		gap: 1.1rem;
	}

	.result-group h3 {
		margin: 0 0 0.5rem;
		font-size: 0.84rem;
		color: var(--ink-muted);
		font-weight: 700;
	}

	.result-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.4rem;
	}

	.result-item {
		inline-size: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		padding: 0.72rem 0.9rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--glass-border-outer);
		background: var(--glass-surface-subtle);
		text-align: start;
		cursor: pointer;
		transition: border-color 0.15s ease, background-color 0.15s ease;
	}

	.result-item:hover {
		border-color: var(--accent);
		background: var(--glass-surface-strong);
	}

	.result-item strong {
		display: block;
		font-size: 0.92rem;
	}

	.result-item span {
		display: block;
		font-size: 0.8rem;
		color: var(--ink-secondary);
	}

	.empty-msg {
		margin: 0;
		color: var(--ink-secondary);
	}

	@media (max-width: 680px) {
		.spec-overview {
			grid-template-columns: 1fr;
		}
	}
</style>
