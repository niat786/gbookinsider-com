import type { Handle } from '@sveltejs/kit/hooks';

const dev = import.meta.env.DEV;

/** Public data that other websites may read from the browser. */
const PUBLIC_FEEDS = new Set(['/api/googlebooks.json', '/llms.txt', '/llms-full.txt']);

export const handle: Handle = async ({ event, resolve }) => {
	// Fetch Metadata resource isolation (modern-web-guidance: security §3.7)
	const fetchSite = event.request.headers.get('sec-fetch-site');
	const fetchMode = event.request.headers.get('sec-fetch-mode');
	const fetchDest = event.request.headers.get('sec-fetch-dest');

	const isPublicFeed = PUBLIC_FEEDS.has(event.url.pathname);

	if (
		!isPublicFeed &&
		fetchSite &&
		!['same-origin', 'same-site', 'none'].includes(fetchSite) &&
		!(
			fetchSite === 'cross-site' &&
			fetchMode === 'navigate' &&
			event.request.method === 'GET' &&
			fetchDest !== 'object' &&
			fetchDest !== 'embed'
		)
	) {
		return new Response('Forbidden', {
			status: 403,
			headers: {
				Vary: 'Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site'
			}
		});
	}

	const response = await resolve(event);
	const headers = new Headers(response.headers);
	const isPage = headers.get('Content-Type')?.includes('text/html') ?? false;

	// Prevent CDN/proxy cache poisoning across Fetch Metadata contexts
	const existingVary = headers.get('Vary');
	const fetchVary = 'Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site';
	headers.set('Vary', existingVary ? `${existingVary}, ${fetchVary}` : fetchVary);

	// Companion & isolation security policies (modern-web-guidance: security)
	headers.set('X-Content-Type-Options', 'nosniff');
	headers.set('X-Frame-Options', 'DENY');
	headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	headers.set('Permissions-Policy', 'camera=(), geolocation=(), microphone=(), payment=(), usb=()');
	headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
	headers.set('Cross-Origin-Resource-Policy', isPublicFeed ? 'cross-origin' : 'same-origin');
	if (isPublicFeed) headers.set('Access-Control-Allow-Origin', '*');

	if (!dev && event.url.protocol === 'https:') {
		headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
	}

	// Pages get their policy from the `csp` option in vite.config.ts.
	// This covers feeds and other non-page responses, which load nothing.
	if (!headers.has('Content-Security-Policy') && !isPage) {
		headers.set('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
	}

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
};
