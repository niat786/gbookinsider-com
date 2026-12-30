import { error } from '@sveltejs/kit';
import { GOOGLEBOOKS } from '#lib/data/googlebooks.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const model = GOOGLEBOOKS.find((m) => m.slug === params.slug);
	if (!model) {
		error(404, 'Googlebook model not found');
	}

	const alternatives = GOOGLEBOOKS.filter((m) => m.id !== model.id).slice(0, 3);

	return {
		model,
		alternatives
	};
};
