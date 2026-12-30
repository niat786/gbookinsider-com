import type { GooglebookModel } from './googlebooks.js';

/**
 * Real product photos. Drop a file named after the model's id into
 * src/lib/assets/products (for example hp-googlebook-14.png) and the site
 * uses it, with a credit, in place of the drawing. See the README there.
 */
const files = import.meta.glob<string>('../assets/products/*.{png,jpg,jpeg,webp,avif}', {
	eager: true,
	query: '?url',
	import: 'default'
});

const photosById = new Map(
	Object.entries(files).map(([path, url]) => [
		path.split('/').pop()!.replace(/\.[^.]+$/, ''),
		url
	])
);

const CREDITS: Record<GooglebookModel['brand'], string> = {
	acer: 'Acer',
	asus: 'ASUS',
	dell: 'Dell',
	hp: 'HP',
	lenovo: 'Lenovo'
};

export function getProductPhoto(
	model: GooglebookModel
): { url: string; credit: string } | undefined {
	const url = photosById.get(model.id);
	return url ? { url, credit: `Photo: ${CREDITS[model.brand]}` } : undefined;
}
