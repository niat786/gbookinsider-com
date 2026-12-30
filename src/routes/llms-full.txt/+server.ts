import type { RequestHandler } from './$types';
import { GOOGLEBOOKS, SHARED_GOOGLEBOOK_PLATFORM } from '#lib/data/googlebooks.js';
import { SITE_URL } from '#lib/seo.js';

export const GET: RequestHandler = () => {
	const tableRows = GOOGLEBOOKS.map(
		(m) =>
			`| [${m.name}](${m.officialUrl}) | $${m.priceUsd.toLocaleString()} | ${m.formFactor} | ${m.displaySizeInches}" ${m.isOled ? 'OLED' : 'IPS LCD'} | ${m.siliconFamily} | ${m.weightDisplay} | ${m.batteryClaim} |`
	).join('\n');

	const modelSections = GOOGLEBOOKS.map(
		(m) => `## ${m.name}

- Brand: ${m.brandName}
- Starting Price (US): $${m.priceUsd.toLocaleString()}
- Official Product Page: ${m.officialUrl}
- GBookInsider Spec Sheet: ${SITE_URL}/devices/${m.slug}
- Form Factor: ${m.formFactorDetail}
- Display: ${m.displaySpec}
- Processor & NPU: ${m.processor}, up to ${m.npuTops} TOPS NPU
- Memory & Storage: ${m.ramOptions}; ${m.storageOptions}
- Weight: ${m.weightDisplay}
- Battery: ${m.batteryClaim}
- Ports: ${m.ports}
- Security: ${m.securityChip}
- Operating System: ${m.osVersion}

${m.summary}

Best for: ${m.bestFor}

Drawback: ${m.drawback}

Price source: ${m.priceSource} (${m.priceSourceUrl}), checked ${m.priceCheckedOn}`
	).join('\n\n');

	const aiFeaturesList = SHARED_GOOGLEBOOK_PLATFORM.aiFeatures
		.map((f) => `- ${f.name}: ${f.description}`)
		.join('\n');

	const body = `# Googlebook Laptops: Full Specifications

Source: ${SITE_URL}
Official Googlebook Site: ${SHARED_GOOGLEBOOK_PLATFORM.officialSiteUrl}

${SHARED_GOOGLEBOOK_PLATFORM.regionalAvailabilityNote}

## Side-by-Side Spec Comparison

| Model | Starting Price (US) | Form Factor | Screen | Chipset | Weight | Claimed Battery |
| --- | --- | --- | --- | --- | --- | --- |
${tableRows}

${modelSections}

## Shared Googlebook Hardware & OS Features

Operating system: ${SHARED_GOOGLEBOOK_PLATFORM.osName}. ${SHARED_GOOGLEBOOK_PLATFORM.osSummary}

Security baseline: ${SHARED_GOOGLEBOOK_PLATFORM.securityStandard}

Built-in AI features:
${aiFeaturesList}
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
