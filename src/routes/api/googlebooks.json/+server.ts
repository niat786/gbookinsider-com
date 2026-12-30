import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { BATTERY_NOTE, GOOGLEBOOKS, SHARED_GOOGLEBOOK_PLATFORM } from '#lib/data/googlebooks.js';
import { getProductPhoto } from '#lib/data/photos.js';
import { PAGE_UPDATED, SITE_URL, absoluteUrl } from '#lib/seo.js';

export const GET: RequestHandler = () => {
	const payload = {
		schemaVersion: '1.0',
		source: SITE_URL,
		updatedAt: PAGE_UPDATED['/'],
		batteryNote: BATTERY_NOTE,
		platform: SHARED_GOOGLEBOOK_PLATFORM,
		count: GOOGLEBOOKS.length,
		devices: GOOGLEBOOKS.map((m) => ({
			id: m.id,
			slug: m.slug,
			url: `${SITE_URL}/devices/${m.slug}`,
			officialUrl: m.officialUrl,
			brand: m.brandName,
			name: m.name,
			image: (() => {
				const photo = getProductPhoto(m);
				return photo ? absoluteUrl(photo.url) : null;
			})(),
			startingPriceUsd: m.priceUsd,
			price: {
				source: m.priceSource,
				sourceUrl: m.priceSourceUrl,
				checkedOn: m.priceCheckedOn,
				note: m.priceNote ?? null
			},
			formFactor: m.formFactor,
			formFactorDetail: m.formFactorDetail,
			thicknessMm: m.thicknessMm ?? null,
			display: {
				sizeInches: m.displaySizeInches,
				spec: m.displaySpec,
				refreshHz: m.refreshHz,
				isOled: m.isOled
			},
			silicon: {
				family: m.siliconFamily,
				processor: m.processor,
				npuTopsMax: m.npuTops
			},
			memory: m.ramOptions,
			storage: m.storageOptions,
			weight: {
				grams: m.weightGrams,
				display: m.weightDisplay
			},
			battery: {
				ratedHoursMax: m.batteryHours,
				capacityWh: m.batteryWh,
				claim: m.batteryClaim
			},
			ports: m.ports,
			security: m.securityChip,
			os: m.osVersion,
			summary: m.summary,
			bestFor: m.bestFor,
			drawback: m.drawback,
			highlights: m.highlights
		}))
	};

	return json(payload, {
		headers: {
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
