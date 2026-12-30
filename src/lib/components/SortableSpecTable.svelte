<script lang="ts">
	import { onMount } from 'svelte';
	import { BATTERY_NOTE, type GooglebookModel } from '#lib/data/googlebooks.js';

	interface Props {
		models: GooglebookModel[];
		compareIds: string[];
		onInspect: (model: GooglebookModel) => void;
		onToggleCompare: (id: string) => void;
	}

	let { models, compareIds, onInspect, onToggleCompare }: Props = $props();

	let tableEl: HTMLTableElement | undefined = $state();
	let statusEl: HTMLParagraphElement | undefined = $state();

	onMount(() => {
		if (!tableEl) return;
		const table = tableEl;
		const tbody = table.tBodies[0];
		if (!tbody) return;

		const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

		function sortRows(
			rows: HTMLTableRowElement[],
			index: number,
			type: string | undefined,
			direction: 'ascending' | 'descending'
		) {
			const factor = direction === 'ascending' ? 1 : -1;
			const getValue = (row: HTMLTableRowElement) => {
				const cell = row.cells[index];
				return cell?.dataset.value ?? cell?.textContent?.trim() ?? '';
			};

			return rows.sort((a, b) => {
				if (type === 'number') {
					return factor * (Number(getValue(a)) - Number(getValue(b)));
				}
				return factor * collator.compare(getValue(a), getValue(b));
			});
		}

		function reorderRows(orderedRows: HTMLTableRowElement[]) {
			const canMoveBefore =
				typeof (tbody as unknown as { moveBefore?: unknown }).moveBefore === 'function';
			for (const row of orderedRows) {
				if (canMoveBefore) {
					(tbody as unknown as { moveBefore: (node: Node, child: Node | null) => void }).moveBefore(
						row,
						null
					);
				} else {
					tbody.appendChild(row);
				}
			}
		}

		function sortBy(button: HTMLButtonElement) {
			const th = button.closest('th');
			if (!th || !table.tHead) return;
			const direction: 'ascending' | 'descending' =
				th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';

			for (const header of table.tHead.rows[0].cells) {
				header.removeAttribute('aria-sort');
			}
			th.setAttribute('aria-sort', direction);

			const rows = sortRows([...tbody.rows], th.cellIndex, th.dataset.type, direction);

			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			const scopedTable = table as HTMLTableElement & {
				startViewTransition?: (cb: () => void) => void;
			};

			if (!reducedMotion && typeof scopedTable.startViewTransition === 'function') {
				scopedTable.startViewTransition(() => reorderRows(rows));
			} else {
				reorderRows(rows);
			}

			if (statusEl) {
				statusEl.textContent = `Sorted by ${button.textContent?.trim()}, ${direction}, ${rows.length} rows`;
			}
		}

		const handleCommand = (event: Event) => {
			const cmdEvent = event as Event & { command?: string; source?: HTMLElement | null };
			if (cmdEvent.command === '--sort' && cmdEvent.source instanceof HTMLButtonElement) {
				sortBy(cmdEvent.source);
			}
		};

		table.addEventListener('command', handleCommand);

		const fallbackCleanups: Array<() => void> = [];
		if (!('commandForElement' in HTMLButtonElement.prototype) && table.tHead) {
			const sortButtons = table.tHead.querySelectorAll<HTMLButtonElement>('button[command="--sort"]');
			for (const btn of sortButtons) {
				const listener = () => sortBy(btn);
				btn.addEventListener('click', listener);
				fallbackCleanups.push(() => btn.removeEventListener('click', listener));
			}
		}

		return () => {
			table.removeEventListener('command', handleCommand);
			for (const cleanup of fallbackCleanups) cleanup();
		};
	});
</script>

<section id="spec-matrix" class="spec-section cv-section" aria-labelledby="spec-matrix-heading">
	<div class="section-head">
		<div>
			<h2 id="spec-matrix-heading">All five Googlebooks side by side</h2>
			<p class="section-sub">
				Select a column heading to sort. Select a laptop name for its full specs.
			</p>
		</div>
		<span class="matrix-badge">
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M20 6 9 17l-5-5" />
			</svg>
			<span>{models.length} laptops</span>
		</span>
	</div>

	<p bind:this={statusEl} role="status" class="sr-only"></p>

	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		tabindex="0"
		role="region"
		aria-labelledby="spec-matrix-caption"
		class="table-wrapper glass-panel"
	>
		<table bind:this={tableEl} id="spec-matrix-table" class="spec-table">
			<caption id="spec-matrix-caption" class="sr-only">
				Googlebook laptops compared by price, claimed battery, weight, screen, chip and design
			</caption>
			<thead>
				<tr>
					<th scope="col" data-type="text">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Model</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="number">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Price (US)</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="number">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Battery (claimed)</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="number">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Weight</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="number">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Screen</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="text">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Chip</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="text">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>Design</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col" data-type="number">
						<button
							type="button"
							{...({
								commandfor: 'spec-matrix-table',
								command: '--sort',
								'aria-description': 'Sortable'
							} as Record<string, string>)}
						>
							<span>AI speed (NPU)</span>
							<span class="sort-indicator" aria-hidden="true"></span>
						</button>
					</th>
					<th scope="col"><span class="sr-only">Actions</span></th>
				</tr>
			</thead>
			<tbody>
				{#each models as m (m.id)}
					<tr>
						<th scope="row" data-value={m.name}>
							<button type="button" class="model-link" onclick={() => onInspect(m)}>
								{m.name}
							</button>
							<span class="row-sub">{m.ramOptions}</span>
						</th>
						<td class="mono-metric price-cell" data-value={m.priceUsd}>${m.priceUsd.toLocaleString()}</td>
						<td class="mono-metric" data-value={m.batteryHours}>Up to {m.batteryHours} hrs</td>
						<td class="mono-metric" data-value={m.weightGrams}>{m.weightDisplay}</td>
						<td data-value={m.displaySizeInches}>
							<span class="mono-metric">{m.displaySizeInches}"</span>
							{m.isOled ? 'OLED' : 'IPS LCD'}
						</td>
						<td data-value={m.siliconFamily}>{m.siliconFamily}</td>
						<td data-value={m.formFactor}>
							{m.formFactor === 'Clamshell' ? 'Standard laptop' : 'Folds into a tablet'}
						</td>
						<td class="mono-metric" data-value={m.npuTops}>Up to {m.npuTops} TOPS</td>
						<td>
							<div class="row-actions">
								<button type="button" class="mini-btn" onclick={() => onInspect(m)}>
									Specs
								</button>
								<button
									type="button"
									class={['mini-btn', compareIds.includes(m.id) && 'is-selected']}
									aria-pressed={compareIds.includes(m.id)}
									onclick={() => onToggleCompare(m.id)}
								>
									{compareIds.includes(m.id) ? 'Added' : '+ Compare'}
								</button>
							</div>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<p class="table-note">
		{BATTERY_NOTE} AI speed is measured in TOPS, or trillions of operations per second. Higher means faster on-device AI features.
	</p>
</section>

<style>
	.spec-section {
		margin-block: 2.75rem;
	}

	.section-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.75rem;
		margin-block-end: 1rem;
	}

	h2 {
		margin: 0;
		font-size: clamp(1.3rem, 2.2vw, 1.65rem);
		letter-spacing: -0.025em;
	}

	.section-sub {
		margin: 0.22rem 0 0;
		color: var(--ink-secondary);
		font-size: 0.9rem;
	}

	.matrix-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.42rem;
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--ink-secondary);
		padding-block: 0.36rem;
		padding-inline: 0.85rem;
		border-radius: var(--radius-pill);
		background: var(--glass-surface-strong);
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-inner-rim);
	}

	.table-wrapper {
		overflow: auto;
		max-inline-size: 100%;
		max-block-size: min(620px, 78dvh);
		container-type: inline-size;
		border-radius: var(--radius-lg);
		scrollbar-gutter: stable;
		overscroll-behavior: contain;
	}

	.spec-table {
		inline-size: 100%;
		min-inline-size: 56rem;
		border-collapse: separate;
		border-spacing: 0;
		text-align: start;
		font-size: 0.86rem;
		--label-2: 'Price (US)';
		--label-3: 'Battery (claimed)';
		--label-4: 'Weight';
		--label-5: 'Screen';
		--label-6: 'Chip';
		--label-7: 'Design';
		--label-8: 'AI speed (NPU)';
		--label-9: 'Actions';
	}

	thead {
		position: sticky;
		inset-block-start: 0;
		z-index: 3;
	}

	thead th {
		background: var(--table-sticky-bg);
		color: var(--ink-muted);
		font-weight: 600;
		font-size: 0.78rem;
		padding-block: 0.8rem;
		padding-inline: 0.95rem;
		border-block-end: 1px solid var(--glass-border-outer);
		white-space: nowrap;
	}

	thead th:has(> button) {
		padding: 0;
	}

	thead th > button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.35rem;
		inline-size: 100%;
		min-block-size: 40px;
		padding-block: 0.8rem;
		padding-inline: 0.95rem;
		border: 0;
		background: transparent;
		font-weight: 600;
		color: inherit;
		cursor: pointer;
		text-align: start;
		transition: color 0.15s ease, background-color 0.15s ease;
	}

	thead th > button:hover {
		color: var(--accent);
		background: var(--accent-soft);
	}

	.sort-indicator {
		display: inline-block;
		inline-size: 0.45rem;
		block-size: 0.45rem;
		border-inline-end: 1.8px solid currentColor;
		border-block-end: 1.8px solid currentColor;
		opacity: 0.35;
		transform: rotate(45deg) translateY(-2px);
		transition: transform 0.16s ease, opacity 0.16s ease;
	}

	thead :global(th[aria-sort='ascending']) {
		color: var(--accent-strong);
	}

	thead :global(th[aria-sort='ascending'] .sort-indicator) {
		opacity: 1;
		transform: rotate(-135deg) translateY(-1px);
	}

	thead :global(th[aria-sort='descending']) {
		color: var(--accent-strong);
	}

	thead :global(th[aria-sort='descending'] .sort-indicator) {
		opacity: 1;
		transform: rotate(45deg) translateY(-2px);
	}

	tbody tr {
		view-transition-name: match-element;
		transition: background-color 0.15s ease;
	}

	tbody tr:hover {
		background: var(--table-row-hover);
	}

	tbody th,
	tbody td {
		padding-block: 0.82rem;
		padding-inline: 0.95rem;
		border-block-end: 1px solid var(--glass-border-outer);
		vertical-align: middle;
		white-space: nowrap;
	}

	tbody tr:last-child th,
	tbody tr:last-child td {
		border-block-end: 0;
	}

	tbody th {
		position: sticky;
		inset-inline-start: 0;
		z-index: 2;
		background: var(--table-sticky-bg);
		font-weight: 600;
		text-align: start;
	}

	.table-note {
		margin: 0.7rem 0 0;
		font-size: 0.8rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.model-link {
		display: block;
		border: 0;
		padding: 0;
		background: transparent;
		font-weight: 700;
		color: var(--ink-primary);
		cursor: pointer;
		text-align: start;
	}

	.model-link:hover {
		color: var(--accent);
	}

	.row-sub {
		display: block;
		font-size: 0.74rem;
		font-weight: 500;
		color: var(--ink-muted);
		margin-block-start: 0.1rem;
	}


	.price-cell {
		font-weight: 600;
	}


	.row-actions {
		display: flex;
		gap: 0.4rem;
		justify-content: flex-end;
	}

	.mini-btn {
		padding-block: 0.34rem;
		padding-inline: 0.72rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--glass-border);
		outline: 1px solid var(--glass-border-outer);
		outline-offset: -1px;
		background: var(--glass-surface-strong);
		font-size: 0.78rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
	}

	.mini-btn:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	.mini-btn.is-selected {
		background: var(--accent-fill);
		border-color: transparent;
		color: var(--accent-fill-ink);
	}

	@media (prefers-reduced-motion: reduce) {
		::view-transition-group(*),
		::view-transition-old(*),
		::view-transition-new(*) {
			animation: none;
		}
	}

	@container (width < 660px) {
		.spec-table {
			min-inline-size: 0;
		}

		.spec-table,
		thead,
		tbody,
		tr,
		th,
		td {
			display: block;
		}

		thead {
			display: none;
		}

		tbody tr {
			margin: 0.75rem;
			border-radius: var(--radius-md);
			border: 1px solid var(--glass-border);
			background: var(--glass-surface-subtle);
			overflow: clip;
		}

		tbody th {
			position: sticky;
			inset-block-start: 0;
			z-index: 2;
			background: var(--table-sticky-bg);
		}

		tbody td {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 0.75rem;
			white-space: normal;
		}

		tbody td:nth-child(2)::before { content: var(--label-2); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(3)::before { content: var(--label-3); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(4)::before { content: var(--label-4); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(5)::before { content: var(--label-5); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(6)::before { content: var(--label-6); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(7)::before { content: var(--label-7); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(8)::before { content: var(--label-8); font-weight: 600; color: var(--ink-muted); }
		tbody td:nth-child(9)::before { content: var(--label-9); font-weight: 600; color: var(--ink-muted); }
	}
</style>
