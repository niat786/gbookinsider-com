export interface ArticleSection {
	heading: string;
	paragraphs: string[];
}

export interface BlogArticle {
	id: string;
	slug: string;
	published: boolean;
	category: 'Review' | 'Lab Test' | 'News' | 'Deep Dive';
	title: string;
	excerpt: string;
	date: string;
	author: string;
	authorRole: string;
	readMinutes: number;
	comments: number;
	featured?: boolean;
	accent: string;
	metricBadge?: string;
	coverImage?: string;
	relatedModelId?: string;
	keyTakeaways: string[];
	sections: ArticleSection[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
	{
		id: 'official-googlebook-lineup-2026',
		slug: 'official-googlebook-laptops-specs-prices-comparison',
		published: false,
		category: 'News',
		title: 'All five official Googlebook laptops compared: specs, US pricing, and hardware tradeoffs',
		excerpt:
			'Full retail specifications for the Acer Googlebook 14, XPS Googlebook, Lenovo Googlebook 15, ASUS Googlebook 14, and HP Googlebook 14, starting at $899 in the US.',
		date: 'Dec 29, 2026',
		author: 'Nadia Karim',
		authorRole: 'Hardware Editor',
		readMinutes: 6,
		comments: 34,
		featured: true,
		accent: '#1a73e8',
		metricBadge: '5 Official Models',
		coverImage: '/images/hero-googlebook.jpg',
		relatedModelId: 'acer-googlebook-14',
		keyTakeaways: [
			'Five official Googlebook models are available from Acer, ASUS, Dell (XPS), HP, and Lenovo, starting at $899 in the US.',
			'Official retail availability in Pakistan has not been announced yet.',
			'Acer, Lenovo, and ASUS use Intel Core Ultra 5 325 (up to Core Ultra 7); Dell XPS and HP use Qualcomm Snapdragon X Elite.',
			'Every model runs Googlebook OS with Gemini Intelligence, Magic Pointer, Gemini Live, Rambler voice-to-text cleanup, and a Google Titan C security chip.'
		],
		sections: [
			{
				heading: 'Lineup pricing and regional availability',
				paragraphs: [
					'The official Googlebook lineup spans five laptops priced between $899 and $1,299 in the United States. Acer holds the entry slot at $899, Dell prices the XPS Googlebook at $999, Lenovo places its 15.3-inch model at $1,099, and ASUS and HP share the $1,299 tier with different priorities.',
					'Google and its hardware partners have published US retail pricing first. Official retail availability in Pakistan has not been announced yet.'
				]
			},
			{
				heading: 'Acer Googlebook 14 ($899): the only 2-in-1 convertible',
				paragraphs: [
					'Acer is the only manufacturer in the launch lineup to ship a 360-degree convertible hinge with USI 2.0 stylus support. It uses a 14-inch 2.8K 120Hz glossy OLED touchscreen rated at 500 nits.',
					'Configurations run on Intel Core Ultra 5 325 up to Core Ultra 7 355 (up to 47 TOPS NPU), with 16 GB or 32 GB of RAM and a 512 GB SSD. At 2.51 lbs (1.14 kg), it packs a 71 Wh battery rated for up to 16 hours, three USB-C ports including Thunderbolt 4, an audio jack, a Titan C chip, and a fingerprint reader.'
				]
			},
			{
				heading: 'XPS Googlebook ($999) and HP Googlebook 14 ($1,299): Snapdragon endurance',
				paragraphs: [
					'Dell and HP both build on Qualcomm Snapdragon X Elite silicon with up to 45 TOPS of NPU throughput. The XPS Googlebook is a 13.4-inch machined aluminum clamshell measuring 12.5 to 12.7 mm thin and weighing roughly 2.2 to 2.22 lbs (1.0 to 1.09 kg). It uses a 500-nit 2.5K IPS LCD touchscreen, 16 GB or 32 GB RAM, 512 GB to 1 TB SSD storage, up to 18 hours of rated battery life, Titan C, and a fingerprint reader. Port count is strict: two USB-C ports and no headphone jack.',
					'The HP Googlebook 14 moves up to a 14-inch 2.8K OLED touchscreen and pushes rated battery life to 19 hours, the highest figure in the lineup. It weighs 2.74 lbs (1.22 to 1.24 kg), offers 16 GB or 32 GB RAM with a 512 GB SSD, and adds facial recognition alongside its fingerprint reader and Google Titan C security module.'
				]
			},
			{
				heading: 'Lenovo Googlebook 15 ($1,099) and ASUS Googlebook 14 ($1,299): screen space vs ultraportable I/O',
				paragraphs: [
					'Lenovo targets desk and split-screen work with a 15.3-inch 2.8K (2880x1800) 120Hz 500-nit OLED touchscreen. It pairs Intel Core Ultra 5 325 (up to Core Ultra 7, up to 47 TOPS NPU) with 16 GB or 32 GB LPDDR5x RAM, a 256 GB or 512 GB SSD, a 70 Wh battery rated up to 13 hours, and a 2.84 lb (1.29 kg) chassis. Connectivity includes two Thunderbolt 4 ports, USB-A, HDMI, and an audio jack, plus Titan C, fingerprint, and face unlock.',
					'ASUS fits the highest memory ceiling and the widest port selection into a 10.9 mm, 2.2 lb (0.99 to 1.0 kg) CNC magnesium-aluminum clamshell. It carries a 14-inch 2.8K / 3K 120Hz anti-glare OLED touchscreen, Intel Core Ultra 5 325 up to Core Ultra 7 Series 3 (up to 49 TOPS NPU), 16 GB up to 64 GB LPDDR5X RAM, 512 GB to 1 TB SSD, and a 70 Wh battery rated up to 16 to 18 hours. Ports cover two Thunderbolt 4 USB-C, two USB-A, HDMI 2.1b, and an audio jack.'
				]
			},
			{
				heading: 'Shared Googlebook OS and Gemini features',
				paragraphs: [
					'All five laptops run Googlebook OS, Google\'s Android-based desktop platform built with ChromeOS foundations. Standard software features include system-wide Gemini Intelligence, Magic Pointer cursor suggestions, Gemini Live, and Rambler voice-to-text cleanup.'
				]
			}
		]
	},
	{
		id: 'battery-shootout-2026',
		slug: 'googlebook-battery-endurance-shootout-2026',
		published: false,
		category: 'Lab Test',
		title: 'Snapdragon X Elite vs Intel Core Ultra Series 3 in the Googlebook lineup',
		excerpt:
			'Comparing rated battery endurance, NPU throughput (45 to 49 TOPS), and display power draw across the HP, XPS, ASUS, Acer, and Lenovo Googlebooks.',
		date: 'Dec 26, 2026',
		author: 'Nadia Karim',
		authorRole: 'Hardware Editor',
		readMinutes: 7,
		comments: 142,
		accent: '#059669',
		metricBadge: 'Up to 19h Rated',
		coverImage: '/images/spotlight-googlebook.jpg',
		relatedModelId: 'hp-googlebook-14',
		keyTakeaways: [
			'HP Googlebook 14 leads rated battery life at up to 19 hours on Snapdragon X Elite with a 14-inch 2.8K OLED panel.',
			'XPS Googlebook is rated up to 18 hours on Snapdragon X Elite with a 13.4-inch 2.5K IPS LCD panel.',
			'ASUS Googlebook 14 (70 Wh, up to 16-18 hours) and Acer Googlebook 14 (71 Wh, up to 16 hours) lead the Intel Core Ultra models.',
			'Lenovo Googlebook 15 uses a 70 Wh battery rated up to 13 hours because it drives a larger 15.3-inch 2.8K 120Hz OLED screen.'
		],
		sections: [
			{
				heading: 'How the two chip platforms split the lineup',
				paragraphs: [
					'Google split its first five laptops across two architectures. Dell (XPS Googlebook) and HP (HP Googlebook 14) use Qualcomm Snapdragon X Elite with up to 45 TOPS of NPU throughput. Acer, ASUS, and Lenovo use Intel Core Ultra 5 325 configurations scaling up to Core Ultra 7, reaching 47 TOPS on Acer and Lenovo and 49 TOPS on ASUS.',
					'On paper, the ARM models sit at the top of the endurance chart: 19 hours for HP and 18 hours for the XPS Googlebook. The Intel models stay competitive in the 14-inch class, with ASUS rated at 16 to 18 hours from a 70 Wh cell and Acer rated at up to 16 hours from a 71 Wh cell.'
				]
			},
			{
				heading: 'Screen size and panel type tradeoffs',
				paragraphs: [
					'The XPS Googlebook is the only model in the group with an IPS LCD touchscreen (13.4-inch, 2.5K, 500 nits) rather than OLED. That choice keeps base pricing at $999 and helps maintain 18-hour battery ratings in a thin 12.5 to 12.7 mm frame.',
					'At the other end, the Lenovo Googlebook 15 drives a 15.3-inch 2880x1800 120Hz OLED panel from a 70 Wh battery. You get substantially more screen area for side-by-side windows, and rated battery life drops to 13 hours as a result.'
				]
			},
			{
				heading: 'Choosing by daily workload',
				paragraphs: [
					'Buyers who work away from a charger all day should look at the HP Googlebook 14 or XPS Googlebook first. Buyers who need up to 64 GB of RAM, anti-glare OLED, or built-in HDMI and USB-A ports will get more flexibility from the ASUS Googlebook 14.'
				]
			}
		]
	},
	{
		id: 'asus-998g-review',
		slug: 'asus-googlebook-14-review-sub-1kg-flagship',
		published: false,
		category: 'Review',
		title: 'ASUS Googlebook 14 overview: 10.9 mm magnesium-aluminum chassis with up to 64 GB RAM',
		excerpt:
			'At 2.2 lbs (0.99-1.0 kg), ASUS combines an anti-glare OLED screen, up to 49 TOPS NPU, dual USB-A, and HDMI 2.1b in a 10.9 mm body.',
		date: 'Dec 24, 2026',
		author: 'Marcus Vance',
		authorRole: 'Reviews Editor',
		readMinutes: 6,
		comments: 89,
		accent: '#0891b2',
		metricBadge: '10.9 mm / 64 GB',
		coverImage: '/images/spotlight-googlebook.jpg',
		relatedModelId: 'asus-googlebook-14',
		keyTakeaways: [
			'Weighs 2.2 lbs (0.99 to 1.0 kg) and measures 10.9 mm thin in a CNC magnesium-aluminum chassis.',
			'Supports 16 GB up to 64 GB LPDDR5X RAM and 512 GB to 1 TB SSD, the highest memory ceiling in the lineup.',
			'Includes 2x Thunderbolt 4 USB-C, 2x USB-A, HDMI 2.1b, and an audio jack without requiring adapters.'
		],
		sections: [
			{
				heading: 'Chassis weight and port density',
				paragraphs: [
					'Ultraportable laptops under 1 kg typically cut legacy ports to hit thinness targets. ASUS took a different path on the ASUS Googlebook 14: the CNC magnesium-aluminum clamshell measures 10.9 mm thin and weighs 2.2 lbs (0.99 to 1.0 kg), yet still fits two Thunderbolt 4 USB-C ports, two USB-A ports, HDMI 2.1b, and a 3.5mm audio jack.',
					'Starting at $1,299 in the US, it matches the HP Googlebook 14 on entry price while offering a lighter frame and broader direct connectivity.'
				]
			},
			{
				heading: 'Anti-glare OLED and 64 GB memory headroom',
				paragraphs: [
					'The 14-inch 2.8K / 3K 120Hz OLED touchscreen uses an anti-glare finish, which reduces reflections under office lighting compared with glossy glass panels. Inside, Intel Core Ultra 5 325 configurations scale up to Core Ultra 7 Series 3 with up to 49 TOPS NPU, paired with 16 GB to 64 GB of LPDDR5X RAM and a 70 Wh battery rated for 16 to 18 hours.'
				]
			}
		]
	},
	{
		id: 'android-continuity-deep-dive',
		slug: 'inside-googlebook-os-android-17-desktop-architecture',
		published: false,
		category: 'Deep Dive',
		title: 'Googlebook OS explained: Android desktop foundations, Gemini Live, Magic Pointer, and Rambler',
		excerpt:
			'How Google combines ChromeOS foundations with Android desktop apps, Titan C hardware security, and on-device Gemini features.',
		date: 'Dec 21, 2026',
		author: 'Elena Rostova',
		authorRole: 'Systems Analyst',
		readMinutes: 6,
		comments: 204,
		accent: '#2563eb',
		metricBadge: 'Googlebook OS',
		relatedModelId: 'dell-xps-googlebook',
		keyTakeaways: [
			'Googlebook OS is Google\'s Android-based desktop platform built with ChromeOS foundations.',
			'Built-in AI tools include Gemini Intelligence, Magic Pointer cursor suggestions, Gemini Live, and Rambler voice-to-text cleanup.',
			'Every official Googlebook pairs a Google Titan C security chip with biometric login.'
		],
		sections: [
			{
				heading: 'Android desktop built on ChromeOS foundations',
				paragraphs: [
					'Googlebook OS brings Google\'s Android desktop platform and ChromeOS foundations together into one operating system across Intel and Snapdragon hardware. Desktop web workflows and Android apps run in the same environment without switching between separate systems.',
					'Every official model includes a 45 to 49 TOPS NPU so routine Gemini Intelligence tasks can run locally with lower latency.'
				]
			},
			{
				heading: 'Magic Pointer, Gemini Live, and Rambler',
				paragraphs: [
					'Three named desktop features sit on top of Gemini Intelligence. Magic Pointer surfaces context-aware suggestions directly near your cursor. Gemini Live handles real-time conversational assistance. Rambler transcribes spoken notes and cleans up filler words into readable text.',
					'Hardware security follows the same baseline across all five laptops: every model includes a Google Titan C security chip and a fingerprint reader, with Lenovo and HP adding facial recognition.'
				]
			}
		]
	},
	{
		id: 'acer-convertible-display',
		slug: 'acer-googlebook-14-display-lab-3k-oled-pwm',
		published: false,
		category: 'Review',
		title: 'Acer Googlebook 14 overview: 360-degree OLED convertible starting at $899',
		excerpt:
			'The lowest-priced Googlebook in the US is also the only 2-in-1 convertible, adding USI 2.0 stylus support, a 71 Wh battery, and three USB-C ports.',
		date: 'Dec 18, 2026',
		author: 'Nadia Karim',
		authorRole: 'Hardware Editor',
		readMinutes: 5,
		comments: 61,
		accent: '#059669',
		metricBadge: '$899 Entry',
		relatedModelId: 'acer-googlebook-14',
		keyTakeaways: [
			'Lowest starting price in the official US lineup at $899.',
			'Only 2-in-1 convertible with a 360-degree hinge and USI 2.0 stylus support.',
			'Includes a 14-inch 2.8K 120Hz 500-nit glossy OLED touchscreen, 71 Wh battery (up to 16 hours), and 3x USB-C ports including Thunderbolt 4.'
		],
		sections: [
			{
				heading: '2-in-1 versatility at the $899 entry tier',
				paragraphs: [
					'Acer priced the Googlebook 14 at $899 in the US without dropping to a budget screen. You get a 14-inch 2.8K 120Hz 500-nit glossy OLED touchscreen mounted on a 360-degree hinge with USI 2.0 stylus support.',
					'Hardware options start with Intel Core Ultra 5 325 and scale up to Core Ultra 7 355 (up to 47 TOPS NPU), alongside 16 GB or 32 GB of RAM and a 512 GB SSD.'
				]
			},
			{
				heading: 'Battery, weight, and triple USB-C ports',
				paragraphs: [
					'At 2.51 lbs (1.14 kg), the Acer Googlebook 14 carries a 71 Wh battery rated for up to 16 hours. Port selection focuses on modern cables with three USB-C ports (including Thunderbolt 4) and a 3.5mm audio jack, backed by a Titan C chip and fingerprint reader.'
				]
			}
		]
	}
];

export const PUBLISHED_ARTICLES: BlogArticle[] = BLOG_ARTICLES.filter((a) => a.published);

export function getArticleBySlug(slug: string): BlogArticle | undefined {
	return PUBLISHED_ARTICLES.find((a) => a.slug === slug);
}
