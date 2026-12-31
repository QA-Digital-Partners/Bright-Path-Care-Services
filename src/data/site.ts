import type { ImageMetadata } from 'astro';
import caregivers from '../assets/photos/caregivers.jpg';
import phoneCall from '../assets/stock/happy-phone-call.webp';
import sharedLiving from '../assets/photos/shared-living.png';

export const site = {
	name: 'Bright Path Care Services',
	tagline:
		'Compassionate support services that empower individuals to live with dignity, independence, and meaningful connection.',
	phone: '(855) 612-7227',
	phoneHref: 'tel:+18556127227',
	email: 'info@brightpathcares.net',
	address: '3060 Williams Dr STE 300 Fairfax, VA 22031',
	directions: 'https://www.google.com/maps/dir/?api=1&destination=3060%20Williams%20Dr%20STE%20300%20Fairfax%2C%20VA%2022031',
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
	 * URL that receives every form on the site as a POST, for example a Formspree endpoint.
	 * It has to accept requests from the browser (CORS) and answer with a 2xx status.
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

export interface Service {
	title: string;
	text: string;
	/** Start of `text`, shown alone while the card on the home page is closed. */
	teaser: string;
	listTitle: string;
	items: string[];
	/** Short version of the rates on the Service Pricing page; "+" stands for "starting at". */
	prices: string[];
	image: ImageMetadata;
	cta: string;
	href: string;
}

export const services: Service[] = [
	{
		title: 'Non-Medical Home Care',
		text: 'Personalized in-home support that helps individuals remain safe, comfortable, and independent.',
		teaser: 'Personalized in-home support that helps individuals remain safe, comfortable, and independent',
		listTitle: 'Services include:',
		items: ['Companion care', 'Personal care assistance', 'Light housekeeping', 'Respite care for family caregivers'],
		prices: ['$30-$60 Per Hour'],
		image: caregivers,
		cta: 'Learn more',
		href: '/home-care-services/',
	},
	{
		title: 'Shared Independent Living Housing',
		text: 'Safe, supportive housing designed for individuals who want independence while benefiting from community and supportive living environments.',
		teaser: 'Safe, supportive housing designed for individuals who want independence',
		listTitle: 'Features include:',
		items: ['Affordable shared housing', 'Structured supportive environment', 'Community living', 'Independence with guidance'],
		prices: ['Semi-Private $1,400+', 'Private $2,000+'],
		image: sharedLiving,
		cta: 'Learn more',
		href: '/shared-independent-living/',
	},
	{
		title: 'ComfortLine (Coming Soon)',
		text: 'A peer support hotline designed to provide understanding, encouragement, and compassionate listening from individuals with shared experiences.',
		teaser: 'A peer support hotline designed to provide understanding, encouragement, and compassionate listening',
		listTitle: 'Focus areas include:',
		items: ['Emotional support', 'Peer connection', 'Encouragement and guidance', 'Non-clinical support'],
		prices: ['From $79/Month'],
		image: phoneCall,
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

export const reasons = [
	{ title: 'Compassionate Care', text: 'We treat every individual with dignity, respect, and kindness.' },
	{ title: 'Personalized Support', text: 'Every care plan is tailored to meet individual needs.' },
	{ title: 'Safe & Supportive Environments', text: 'Whether at home or in shared living, safety and comfort come first.' },
	{ title: 'Community Focused', text: 'We believe connection and belonging are essential to well-being.' },
];

export const steps = [
	{ title: 'Reach Out', text: 'Call, email, or fill out our form. Tell us who needs care and what kind of support you are looking for.' },
	{ title: 'Schedule a Consultation', text: 'We talk through your needs, goals, and budget, and answer your questions.' },
	{ title: 'Get Your Care Plan', text: 'You receive a personalized care plan with exact, upfront pricing and no hidden fees.' },
	{ title: 'Start Your Support', text: 'We help with scheduling, billing, and care coordination, with flexible options that grow with your needs.' },
];

export const paymentTypes = ['Private pay', 'Long‑term care insurance', 'Veterans Aid & Attendance benefits', 'Other financial resources or plans'];

export const pricingPromises = [
	'Provide upfront pricing — no hidden fees',
	'Offer flexible care options that grow with your needs',
	'Tailor services based on your goals and budget',
	'Support you through scheduling, billing, and care coordination',
];
