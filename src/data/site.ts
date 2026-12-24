export const site = {
	name: 'Bright Path Care Services',
	tagline:
		'Compassionate support services that empower individuals to live with dignity, independence, and meaningful connection.',
	phone: '(855) 612-7227',
	phoneHref: 'tel:+18556127227',
	email: 'info@brightpathcares.net',
	address: '3060 Williams Dr STE 300 Fairfax, VA 22031',
	mapEmbed:
		'https://maps.google.com/maps?q=3060%20Williams%20Dr%20STE%20300%20Fairfax%2C%20VA%2022031&t=m&z=15&output=embed&iwloc=near',
	social: [
		{ icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/brightpathcares', color: '#0077b5' },
		{ icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/brightpathcares', color: '#262626' },
		{ icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/brightpathcares', color: '#3b5998' },
	],
	applyHousing: 'https://form.jotform.com/243313538439156',
	applyJob: 'https://form.jotform.com/241279029140048',
	/**
	 * URL that receives every form on the site as a POST.
	 * While it is empty, forms send nothing and ask the visitor to call or email instead.
	 */
	formEndpoint: '',
} as const;

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
	{ label: 'Home', href: '/' },
	{ label: 'About Us', href: '/about-us/' },
	{
		label: 'Our Services',
		href: '/services/',
		children: [
			{ label: 'Home Care Services', href: '/home-care-services/' },
			{ label: 'Shared Independent Living', href: '/shared-independent-living/' },
			{ label: 'ComfortLine (Coming Soon)', href: '/comfortline-coming-soon/' },
			{ label: 'Service Pricing', href: '/service-pricing/' },
		],
	},
	{ label: 'Careers', href: '/careers/' },
	{ label: 'Resources', href: '/resources/' },
	{ label: 'Contact', href: '/contact/' },
];

export const services = [
	{
		title: 'Non-Medical Home Care',
		text: 'Personalized in-home support that helps individuals remain safe, comfortable, and independent.',
		listTitle: 'Services include:',
		items: ['Companion care', 'Personal care assistance', 'Light housekeeping', 'Respite care for family caregivers'],
		cta: 'Learn more',
		href: '/home-care-services/',
	},
	{
		title: 'Shared Independent Living Housing',
		text: 'Safe, supportive housing designed for individuals who want independence while benefiting from community and supportive living environments.',
		listTitle: 'Features include:',
		items: ['Affordable shared housing', 'Structured supportive environment', 'Community living', 'Independence with guidance'],
		cta: 'Learn more',
		href: '/shared-independent-living/',
	},
	{
		title: 'ComfortLine (Coming Soon)',
		text: 'A peer support hotline designed to provide understanding, encouragement, and compassionate listening from individuals with shared experiences.',
		listTitle: 'Focus areas include:',
		items: ['Emotional support', 'Peer connection', 'Encouragement and guidance', 'Non-clinical support'],
		cta: 'Join the Waitlist',
		href: '/comfortline-coming-soon/',
	},
];

export const serviceAreas = [
	{
		region: 'Northern Virginia',
		places: ['Fairfax County', 'Arlington County', 'Loudoun County', 'Prince William County', 'City of Manassas', 'City of Alexandria'],
	},
	{ region: 'Missouri', places: ['Jackson County', 'Clay County', 'Cass County'] },
];
