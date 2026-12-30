import companion from '../assets/stock/reading-on-the-sofa.webp';
import housekeeping from '../assets/stock/washing-dishes.webp';
import personal from '../assets/stock/brushing-hair.webp';
import respite from '../assets/stock/daughter-and-mother.webp';

/** The four types of home care, on the Home Care Services page. */
export const care = [
	{
		title: 'Companion Care',
		text: 'Friendly companionship that helps reduce loneliness and promotes emotional well-being.',
		listTitle: 'Includes:',
		items: ['Conversation and companionship', 'Recreational activities', 'Errands and transportation', 'Meal companionship'],
		image: companion,
		alt: 'A caregiver reading a book with a senior man on a sofa',
	},
	{
		title: 'Personal Care Assistance',
		text: 'Support with essential daily activities while maintaining dignity and respect.',
		listTitle: 'Includes:',
		items: ['Bathing and grooming', 'Dressing assistance', 'Mobility assistance', 'Toileting support'],
		image: personal,
		alt: 'A caregiver brushing the hair of a senior man by a window',
	},
	{
		title: 'Light Housekeeping',
		text: 'Help maintaining a clean, safe living environment.',
		listTitle: 'Includes:',
		items: ['Laundry, folding, and ironing', 'Dishwashing', 'Tidying and organization', 'General cleaning and vacuuming', 'Dusting'],
		image: housekeeping,
		alt: 'A woman washing the dishes in a bright kitchen',
	},
	{
		title: 'Respite Care',
		text: 'Temporary relief for family caregivers.',
		listTitle: 'Benefits:',
		items: ['Prevent caregiver burnout', 'Flexible scheduling', 'Peace of mind for families'],
		image: respite,
		alt: 'A woman and her elderly mother holding hands and smiling in a garden',
	},
];
