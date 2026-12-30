/**
 * Facts about who runs the site and how data is handled.
 * Fill these in before launch. Anything left empty is hidden from visitors,
 * and `npm run dev` shows a reminder on the policy pages.
 */
export const SITE_OWNER = {
	/** Your full name or registered company name. */
	name: '',
	/** City and country, or a postal address. */
	location: '',
	/** One or two sentences on your background and why you run the site. */
	bio: '',
	/** Company that hosts the site, for example "Cloudflare". */
	hostingProvider: '',
	/** How long the host keeps access logs, for example "30 days". */
	logRetention: '',
	/** Company that handles your email, for example "Google Workspace". */
	emailProvider: '',
	/** Countries where those companies process data. */
	dataLocations: '',
	/** Country whose law governs the terms, for example "Pakistan". */
	governingLaw: ''
};

export const MISSING_OWNER_FIELDS = Object.entries(SITE_OWNER)
	.filter(([, value]) => !value.trim())
	.map(([key]) => key);
