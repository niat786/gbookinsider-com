import { error } from '@sveltejs/kit';
import { PUBLISHED_ARTICLES, getArticleBySlug } from '#lib/data/articles.js';
import { GOOGLEBOOKS } from '#lib/data/googlebooks.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const article = getArticleBySlug(params.slug);
	if (!article) {
		error(404, 'Article not found');
	}

	const relatedModel = article.relatedModelId
		? GOOGLEBOOKS.find((m) => m.id === article.relatedModelId) ?? null
		: null;

	const moreArticles = PUBLISHED_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

	return {
		article,
		relatedModel,
		moreArticles
	};
};
