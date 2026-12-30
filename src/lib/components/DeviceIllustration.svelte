<script lang="ts">
	import type { GooglebookModel } from '#lib/data/googlebooks.js';
	import { getProductPhoto } from '#lib/data/photos.js';

	interface Props {
		model: GooglebookModel;
		alt?: string;
		priority?: boolean;
	}

	let { model, alt, priority = false }: Props = $props();
	const photo = $derived(getProductPhoto(model));
</script>

{#if photo}
	<div class="device-frame">
		<img
			src={photo.url}
			alt={alt ?? model.name}
			width="1200"
			height="908"
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : undefined}
			decoding="async"
			class="device-photo"
		/>
	</div>
{/if}

<style>
	.device-frame {
		inline-size: 100%;
		aspect-ratio: 4 / 3;
		display: grid;
		place-items: center;
		padding: 0.35rem;
	}

	.device-photo {
		inline-size: 100%;
		block-size: 100%;
		object-fit: contain;
		filter: drop-shadow(0 12px 22px rgb(15 23 42 / 0.16));
		transition: transform 0.2s ease;
	}
</style>
