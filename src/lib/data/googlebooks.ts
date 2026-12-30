export type BrandId = 'acer' | 'asus' | 'dell' | 'hp' | 'lenovo';
export type FormFactor = 'Clamshell' | 'Convertible 360°';
export type SiliconFamily = 'Intel Core Ultra' | 'Snapdragon X Elite';

export interface GooglebookModel {
	id: string;
	slug: string;
	brand: BrandId;
	brandName: string;
	name: string;
	tagline: string;
	summary: string;
	pick: string;
	bestFor: string;
	drawback: string;
	releaseStatus: 'Available' | 'Flagship Tested' | 'Upcoming';
	announced: string;
	priceUsd: number;
	/** Where the US list price was seen, and when. */
	priceSource: string;
	priceSourceUrl: string;
	priceCheckedOn: string;
	priceNote?: string;
	officialUrl: string;
	officialLabel: string;
	formFactor: FormFactor;
	formFactorDetail: string;
	thicknessMm?: string;
	siliconFamily: SiliconFamily;
	processor: string;
	npuTops: number;
	ramOptions: string;
	ramGb: number;
	storageOptions: string;
	storageGb: number;
	displaySizeInches: number;
	displaySpec: string;
	refreshHz: number;
	isOled: boolean;
	weightGrams: number;
	weightDisplay: string;
	batteryHours: number;
	batteryClaim: string;
	batteryWh: number | null;
	securityChip: string;
	ports: string;
	osVersion: string;
	glowBar: string;
	finishName: string;
	chassisColor: string;
	chassisEdge: string;
	screenAccent: string;
	highlights: string[];
}

export interface EditorialStory {
	id: string;
	category: 'Review' | 'Lab Test' | 'News' | 'Deep Dive';
	title: string;
	excerpt: string;
	date: string;
	readMinutes: number;
	comments: number;
	featured?: boolean;
	accent: string;
	metricBadge?: string;
}

export interface BrandSummary {
	id: BrandId;
	name: string;
	count: number;
	signature: string;
}

export interface SharedPlatformInfo {
	officialSiteUrl: string;
	usStartingPriceUsd: number;
	regionalAvailabilityNote: string;
	osName: string;
	osSummary: string;
	aiFeatures: Array<{
		name: string;
		description: string;
	}>;
	securityStandard: string;
}

export const BATTERY_NOTE =
	"Battery hours are Google's estimates, based on its web-browsing tests. Expect less in everyday use.";

export function formatDate(iso: string): string {
	return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	});
}

export const SHARED_GOOGLEBOOK_PLATFORM: SharedPlatformInfo = {
	officialSiteUrl: 'https://googlebook.google/',
	usStartingPriceUsd: 899,
	regionalAvailabilityNote:
		'Prices are US list prices, starting at $899. Shops often run sales. Googlebooks are also sold in the UK, Canada, Germany and Australia. We have not seen an official launch announced for Pakistan.',
	osName: 'Googlebook OS',
	osSummary:
		"Googlebook OS is Google's laptop system. It combines Android with parts of ChromeOS, so you get desktop Chrome and Android apps in one place.",
	aiFeatures: [
		{
			name: 'Gemini Intelligence',
			description:
				'Google\'s AI built into the system for summaries, writing help and suggested actions.'
		},
		{
			name: 'Magic Pointer',
			description:
				'Context-aware cursor suggestions that surface relevant actions right where you point across tabs, documents, and apps.'
		},
		{
			name: 'Gemini Live',
			description:
				'Conversational voice and screen-aware assistance built into the desktop for real-time brainstorming and troubleshooting.'
		},
		{
			name: 'Rambler',
			description:
				'Voice-to-text dictation and automatic cleanup that turns spoken notes into structured, readable text.'
		}
	],
	securityStandard:
		'Every model has a Google Titan security chip and a fingerprint reader.'
};

export const BRANDS: BrandSummary[] = [
	{ id: 'acer', name: 'Acer', count: 1, signature: '14" 2-in-1 OLED Convertible' },
	{ id: 'dell', name: 'Dell XPS', count: 1, signature: '13.4" Snapdragon Ultrathin' },
	{ id: 'lenovo', name: 'Lenovo', count: 1, signature: '15.3" 2.8K OLED Workspace' },
	{ id: 'asus', name: 'ASUS', count: 1, signature: '10.9mm Magnesium Clamshell' },
	{ id: 'hp', name: 'HP', count: 1, signature: '19-Hour Snapdragon Endurance' }
];

export const GOOGLEBOOKS: GooglebookModel[] = [
	{
		id: 'acer-googlebook-14',
		slug: 'acer-googlebook-14',
		brand: 'acer',
		brandName: 'Acer',
		name: 'Acer Googlebook 14',
		tagline: 'The cheapest Googlebook, with a screen that folds all the way round and works with a pen',
		summary: 'The Acer Googlebook 14 has the lowest list price in the lineup at $899, and it is the only model that folds into a tablet. It has a 14-inch OLED touchscreen, an Intel Core Ultra 5 325 chip and stylus support (USI 2.0, pen sold separately). Google estimates up to 16 hours of web browsing.',
		pick: 'Cheapest, and the only 2-in-1',
		bestFor: 'Choose it if you want to spend the least, draw or take notes with a pen, or fold the screen flat.',
		drawback: 'Lower battery estimate than the Snapdragon models. All three USB ports are USB-C.',
		releaseStatus: 'Available',
		announced: '2026',
		priceUsd: 899,
		priceSource: 'Starry Hope price guide',
		priceSourceUrl: 'https://www.starryhope.com/chromebooks/which-googlebook-to-buy-2026/',
		priceCheckedOn: '2026-12-25',
		priceNote: 'Acer called this a limited-time launch price, so it may go up.',
		officialUrl: 'https://www.acer.com/us-en/laptops/acer-googlebook/acer-googlebook-14',
		officialLabel: 'Acer product page',
		formFactor: 'Convertible 360°',
		formFactorDetail: 'Convertible 2-in-1 with 360-degree hinge and USI 2.0 stylus support',
		siliconFamily: 'Intel Core Ultra',
		processor: 'Intel Core Ultra 5 325 (up to Core Ultra 7 355)',
		npuTops: 47,
		ramOptions: '16 GB or 32 GB RAM',
		ramGb: 16,
		storageOptions: '512 GB SSD',
		storageGb: 512,
		displaySizeInches: 14.0,
		displaySpec: '14-inch 2.8K (120Hz, 500-nit) glossy OLED touchscreen',
		refreshHz: 120,
		isOled: true,
		weightGrams: 1140,
		weightDisplay: '2.51 lbs (1.14 kg)',
		batteryHours: 16,
		batteryClaim: 'Up to 16 hours (71 Wh)',
		batteryWh: 71,
		securityChip: 'Google Titan security chip, fingerprint reader',
		ports: '3x USB-C (including Thunderbolt 4), 3.5mm audio jack',
		osVersion: 'Googlebook OS (Android-based desktop with ChromeOS foundations)',
		glowBar: 'Googlebook ambient indicator + Gemini key',
		finishName: 'Anodized Aluminum',
		chassisColor: '#cfd8e3',
		chassisEdge: '#8fa3bd',
		screenAccent: '#1a73e8',
		highlights: [
			'Only 2-in-1 convertible in the Googlebook lineup, with a 360-degree hinge and USI 2.0 stylus support',
			'14-inch 2.8K 120Hz 500-nit glossy OLED touchscreen starting at $899 US',
			'Intel Core Ultra 5 325 to Core Ultra 7 355 with up to 47 TOPS NPU and 16 GB or 32 GB RAM',
			'71 Wh battery rated up to 16 hours at 2.51 lbs (1.14 kg), plus 3x USB-C (Thunderbolt 4) and an audio jack'
		]
	},
	{
		id: 'dell-xps-googlebook',
		slug: 'dell-xps-googlebook',
		brand: 'dell',
		brandName: 'Dell (XPS)',
		name: 'XPS Googlebook',
		tagline: 'The smallest Googlebook: 13.4 inches, 2.2 lbs and up to 18 hours claimed',
		summary: 'The XPS Googlebook is the smallest of the five, with a 13.4-inch screen in a 2.2 lb aluminum body. It costs $999 with 16 GB of memory and 512 GB of storage. Google estimates up to 18 hours of web browsing from its Snapdragon X Elite chip. It has just two USB-C ports.',
		pick: 'Smallest',
		bestFor: 'Choose it if you travel a lot and want a small laptop with a high battery estimate.',
		drawback: 'Only two USB-C ports and no headphone jack. The screen is LCD, not OLED.',
		releaseStatus: 'Available',
		announced: '2026',
		priceUsd: 999,
		priceSource: 'Google Store',
		priceSourceUrl: 'https://store.google.com/us/product/xps_googlebook?hl=en-US',
		priceCheckedOn: '2026-12-29',
		officialUrl: 'https://store.google.com/us/product/xps_googlebook?hl=en-US',
		officialLabel: 'Google Store page',
		formFactor: 'Clamshell',
		formFactorDetail: 'Ultra-thin machined aluminum clamshell (12.7 mm thin)',
		thicknessMm: '12.7 mm',
		siliconFamily: 'Snapdragon X Elite',
		processor: 'Qualcomm Snapdragon X Elite',
		npuTops: 45,
		ramOptions: '16 GB or 32 GB RAM',
		ramGb: 16,
		storageOptions: '512 GB to 1 TB SSD',
		storageGb: 512,
		displaySizeInches: 13.4,
		displaySpec: '13.4-inch 2.5K (30-120Hz, 500-nit) IPS LCD touchscreen',
		refreshHz: 120,
		isOled: false,
		weightGrams: 1000,
		weightDisplay: '2.2 lbs (1.0 kg)',
		batteryHours: 18,
		batteryClaim: 'Up to 18 hours (52 Wh)',
		batteryWh: 52,
		securityChip: 'Google Titan C2 security module, fingerprint reader',
		ports: '2x USB-C ports (no headphone jack)',
		osVersion: 'Googlebook OS (Android-based desktop with ChromeOS foundations)',
		glowBar: 'Googlebook ambient indicator + Gemini key',
		finishName: 'Machined Aluminum',
		chassisColor: '#cbd5e1',
		chassisEdge: '#64748b',
		screenAccent: '#2563eb',
		highlights: [
			'12.7 mm thin machined aluminum body weighing 2.2 lbs (1.0 kg)',
			'Qualcomm Snapdragon X Elite with up to 45 TOPS NPU and up to 18 hours rated battery life',
			'13.4-inch 2.5K 500-nit IPS LCD touchscreen with 16 GB or 32 GB RAM and 512 GB to 1 TB SSD',
			'Minimal I/O with 2x USB-C ports and no 3.5mm headphone jack; Titan C2 security module and fingerprint reader'
		]
	},
	{
		id: 'lenovo-googlebook-15',
		slug: 'lenovo-googlebook-15',
		brand: 'lenovo',
		brandName: 'Lenovo',
		name: 'Lenovo Googlebook 15',
		tagline: 'The biggest screen in the lineup, with HDMI, USB-A and face unlock',
		summary: 'The Lenovo Googlebook 15 has the largest screen in the lineup, a 15.3-inch OLED, from $1,099.99. It weighs 2.84 lbs and has HDMI and USB-A built in. Google estimates up to 13 hours of web browsing, the lowest of the five.',
		pick: 'Biggest screen',
		bestFor: 'Choose it if you work with two windows side by side or plug into monitors and USB sticks.',
		drawback: 'The heaviest of the five, with the lowest battery estimate.',
		releaseStatus: 'Available',
		announced: '2026',
		priceUsd: 1099.99,
		priceSource: 'Lenovo',
		priceSourceUrl: 'https://www.lenovo.com/us/en/p/laptops/googlebook/googlebook-series/lenovo-googlebook-15/len101o0001',
		priceCheckedOn: '2026-12-17',
		officialUrl:
			'https://www.lenovo.com/us/en/p/laptops/googlebook/googlebook-series/lenovo-googlebook-15/len101o0001',
		officialLabel: 'Lenovo product page',
		formFactor: 'Clamshell',
		formFactorDetail: 'Large-screen productivity clamshell',
		siliconFamily: 'Intel Core Ultra',
		processor: 'Intel Core Ultra 5 325',
		npuTops: 47,
		ramOptions: '16 GB or 32 GB LPDDR5x RAM',
		ramGb: 16,
		storageOptions: '256 GB or 512 GB SSD',
		storageGb: 512,
		displaySizeInches: 15.3,
		displaySpec: '15.3-inch 2.8K (2880x1800, 120Hz, 500-nit) OLED touchscreen',
		refreshHz: 120,
		isOled: true,
		weightGrams: 1290,
		weightDisplay: '2.84 lbs (1.29 kg)',
		batteryHours: 13,
		batteryClaim: 'Up to 13 hours (70 Wh)',
		batteryWh: 70,
		securityChip: 'Google Titan C2 security module, fingerprint + face unlock',
		ports: '2x Thunderbolt 4, USB-A, HDMI 2.0, 3.5mm audio jack',
		osVersion: 'Googlebook OS (Android-based desktop with ChromeOS foundations)',
		glowBar: 'Googlebook ambient indicator + Gemini key',
		finishName: 'Brushed Aluminum',
		chassisColor: '#c4cdd8',
		chassisEdge: '#6b7a8f',
		screenAccent: '#4285f4',
		highlights: [
			'Largest display in the lineup: 15.3-inch 2.8K (2880x1800) 120Hz 500-nit OLED touchscreen',
			'Intel Core Ultra 5 325 with up to 47 TOPS NPU and 16 GB or 32 GB LPDDR5x RAM',
			'Broad port selection with 2x Thunderbolt 4, USB-A, HDMI, and audio jack',
			'Titan C2 security module with both fingerprint reader and face unlock; 70 Wh battery rated up to 13 hours'
		]
	},
	{
		id: 'asus-googlebook-14',
		slug: 'asus-googlebook-14',
		brand: 'asus',
		brandName: 'ASUS',
		name: 'ASUS Googlebook 14',
		tagline: 'Very light, with HDMI, USB-A and up to 64 GB of memory',
		summary: 'The ASUS Googlebook 14 weighs about 2.2 lbs yet still has HDMI, two USB-A and two Thunderbolt 4 ports. It can be ordered with up to 64 GB of memory, the most in the lineup. It starts at $1,299. Google estimates up to 16 hours of web browsing; ASUS quotes up to 18 hours of video.',
		pick: 'Lightest with full ports',
		bestFor: 'Choose it if you want a very light laptop without carrying adapters, or need lots of memory.',
		drawback: 'The highest list price, $400 more than the Acer.',
		releaseStatus: 'Available',
		announced: '2026',
		priceUsd: 1299,
		priceSource: 'Starry Hope price guide',
		priceSourceUrl: 'https://www.starryhope.com/chromebooks/which-googlebook-to-buy-2026/',
		priceCheckedOn: '2026-12-25',
		officialUrl: 'https://www.asus.com/laptops/for-home/googlebook/asus-googlebook-14/',
		officialLabel: 'ASUS product page',
		formFactor: 'Clamshell',
		formFactorDetail: 'Ultraportable CNC magnesium-aluminum clamshell (10.99 mm thin)',
		thicknessMm: '10.99 mm',
		siliconFamily: 'Intel Core Ultra',
		processor: 'Intel Core Ultra 5 325 (up to Core Ultra 7 Series 3)',
		npuTops: 49,
		ramOptions: '16 GB up to 64 GB LPDDR5X RAM',
		ramGb: 16,
		storageOptions: '512 GB to 1 TB SSD',
		storageGb: 512,
		displaySizeInches: 14.0,
		displaySpec: '14-inch 3K (120Hz) anti-glare OLED touchscreen',
		refreshHz: 120,
		isOled: true,
		weightGrams: 990,
		weightDisplay: '2.2 lbs (0.99 kg)',
		batteryHours: 16,
		batteryClaim: 'Up to 16 hours (70 Wh)',
		batteryWh: 70,
		securityChip: 'Google Titan security chip, fingerprint reader',
		ports: '2x Thunderbolt 4 USB-C, 2x USB-A, HDMI 2.1, 3.5mm audio jack',
		osVersion: 'Googlebook OS (Android-based desktop with ChromeOS foundations)',
		glowBar: 'Googlebook ambient indicator + Gemini key',
		finishName: 'CNC Magnesium-Aluminum',
		chassisColor: '#e2e8f0',
		chassisEdge: '#94a3b8',
		screenAccent: '#0891b2',
		highlights: [
			'10.99 mm thin CNC magnesium-aluminum chassis weighing 2.2 lbs (0.99 kg)',
			'Highest RAM and NPU ceiling in the lineup: up to 64 GB LPDDR5X RAM and up to 49 TOPS NPU',
			'14-inch 3K 120Hz anti-glare OLED touchscreen with 512 GB to 1 TB SSD',
			'No-dongle I/O: 2x Thunderbolt 4 USB-C, 2x USB-A, HDMI 2.1, and 3.5mm audio jack'
		]
	},
	{
		id: 'hp-googlebook-14',
		slug: 'hp-googlebook-14',
		brand: 'hp',
		brandName: 'HP',
		name: 'HP Googlebook 14',
		tagline: 'Up to 19 hours claimed, an OLED screen and face unlock',
		summary: 'The HP Googlebook 14 has the longest battery estimate in the lineup: up to 19 hours of web browsing, according to Google. It has a 14-inch OLED touchscreen, a Snapdragon X Elite chip and both fingerprint and face sign-in. HP sells it from $1,199.99 with 256 GB of storage.',
		pick: 'Longest battery estimate',
		bestFor: 'Choose it if you spend long days away from a charger and want an OLED screen.',
		drawback: 'No USB-A or HDMI, and the lowest price only gets 256 GB of storage.',
		releaseStatus: 'Available',
		announced: '2026',
		priceUsd: 1199.99,
		priceSource: 'HP',
		priceSourceUrl: 'https://www.hp.com/us-en/shop/pdp/hp-googlebook-14-cj7x9av-1',
		priceCheckedOn: '2026-12-27',
		priceNote: 'HP sells the 256 GB model at this price. The 512 GB model lists at $1,299 at Google Store and Best Buy.',
		officialUrl: 'https://www.hp.com/us-en/shop/pdp/hp-googlebook-14-cj7x9av-1',
		officialLabel: 'HP product page',
		formFactor: 'Clamshell',
		formFactorDetail: 'Premium clamshell built for maximum battery endurance',
		siliconFamily: 'Snapdragon X Elite',
		processor: 'Qualcomm Snapdragon X Elite',
		npuTops: 45,
		ramOptions: '16 GB or 32 GB RAM',
		ramGb: 16,
		storageOptions: '256 GB, 512 GB or 1 TB SSD',
		storageGb: 256,
		displaySizeInches: 14.0,
		displaySpec: '14-inch 2.8K (up to 120Hz) OLED touchscreen',
		refreshHz: 120,
		isOled: true,
		weightGrams: 1240,
		weightDisplay: '2.74 lbs (1.24 kg)',
		batteryHours: 19,
		batteryClaim: 'Up to 19 hours (70 Wh)',
		batteryWh: 70,
		securityChip: 'Google Titan security chip, fingerprint reader, facial recognition',
		ports: '2x USB-C (10 Gbps), 3.5mm audio jack',
		osVersion: 'Googlebook OS (Android-based desktop with ChromeOS foundations)',
		glowBar: 'Googlebook ambient indicator + Gemini key',
		finishName: 'Anodized Aluminum',
		chassisColor: '#bfc9d6',
		chassisEdge: '#708299',
		screenAccent: '#0f9d58',
		highlights: [
			'Longest battery estimate in the lineup at up to 19 hours',
			'Qualcomm Snapdragon X Elite with up to 45 TOPS NPU, 16 GB or 32 GB RAM, and 256 GB to 1 TB SSD',
			'14-inch 2.8K OLED touchscreen in a 2.74 lb (1.24 kg) clamshell',
			'Google Titan security chip paired with both fingerprint reader and facial recognition'
		]
	}
];

export const EDITORIAL_STORIES: EditorialStory[] = [
	{
		id: 'official-googlebook-lineup-2026',
		category: 'News',
		title: 'All five official Googlebook laptops compared: specs, US pricing, and hardware tradeoffs',
		excerpt:
			'Full retail specifications for the Acer Googlebook 14, XPS Googlebook, Lenovo Googlebook 15, ASUS Googlebook 14, and HP Googlebook 14, starting at $899 in the US.',
		date: 'Dec 29, 2026',
		readMinutes: 6,
		comments: 34,
		featured: true,
		accent: '#1a73e8',
		metricBadge: '5 Official Models'
	},
	{
		id: 'battery-shootout-2026',
		category: 'Lab Test',
		title: 'Snapdragon X Elite vs Intel Core Ultra Series 3 in the Googlebook lineup',
		excerpt:
			'Comparing rated battery endurance, NPU throughput (45 to 49 TOPS), and display power draw across the HP, XPS, ASUS, Acer, and Lenovo Googlebooks.',
		date: 'Dec 26, 2026',
		readMinutes: 7,
		comments: 142,
		accent: '#0f9d58',
		metricBadge: 'Up to 19h Rated'
	},
	{
		id: 'asus-998g-review',
		category: 'Review',
		title: 'ASUS Googlebook 14 overview: 10.9 mm magnesium-aluminum chassis with up to 64 GB RAM',
		excerpt:
			'At 2.2 lbs (0.99-1.0 kg), ASUS combines an anti-glare OLED screen, up to 49 TOPS NPU, dual USB-A, and HDMI 2.1b in a 10.9 mm body.',
		date: 'Dec 24, 2026',
		readMinutes: 6,
		comments: 89,
		accent: '#0891b2',
		metricBadge: '10.9 mm / 64 GB'
	},
	{
		id: 'android-continuity-deep-dive',
		category: 'Deep Dive',
		title: 'Googlebook OS explained: Android desktop foundations, Gemini Live, Magic Pointer, and Rambler',
		excerpt:
			'How Google combines ChromeOS foundations with Android desktop apps, Titan C hardware security, and on-device Gemini features.',
		date: 'Dec 21, 2026',
		readMinutes: 6,
		comments: 204,
		accent: '#2563eb',
		metricBadge: 'Googlebook OS'
	},
	{
		id: 'acer-convertible-display',
		category: 'Review',
		title: 'Acer Googlebook 14 overview: 360-degree OLED convertible starting at $899',
		excerpt:
			'The lowest-priced Googlebook in the US is also the only 2-in-1 convertible, adding USI 2.0 stylus support, a 71 Wh battery, and three USB-C ports.',
		date: 'Dec 18, 2026',
		readMinutes: 5,
		comments: 61,
		accent: '#2563eb',
		metricBadge: '$899 Entry'
	}
];
