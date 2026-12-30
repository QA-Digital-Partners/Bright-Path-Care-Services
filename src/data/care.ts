import companion from '../assets/stock/laughing-over-a-game.webp';
import housekeeping from '../assets/stock/vacuuming-the-living-room.webp';
import personal from '../assets/stock/doing-her-hair.webp';
import respite from '../assets/stock/grandmother-hug.webp';

/** The four types of home care, on the Home Care Services page. */
export const care = [
	{
		title: 'Companion Care',
		text: 'Friendly companionship that helps reduce loneliness and promotes emotional well-being.',
		listTitle: 'Includes:',
		items: ['Conversation and companionship', 'Recreational activities', 'Errands and transportation', 'Meal companionship'],
		image: companion,
		alt: 'A young woman and a senior man laughing over a dice game on a sofa',
	},
	{
		title: 'Personal Care Assistance',
		text: 'Support with essential daily activities while maintaining dignity and respect.',
		listTitle: 'Includes:',
		items: ['Bathing and grooming', 'Dressing assistance', 'Mobility assistance', 'Toileting support'],
		image: personal,
		alt: 'A caregiver doing the hair of a senior woman at home',
	},
	{
		title: 'Light Housekeeping',
		text: 'Help maintaining a clean, safe living environment.',
		listTitle: 'Includes:',
		items: ['Laundry, folding, and ironing', 'Dishwashing', 'Tidying and organization', 'General cleaning and vacuuming', 'Dusting'],
		image: housekeeping,
		alt: 'A woman vacuuming a bright living room while a man sits on the sofa',
	},
	{
		title: 'Respite Care',
		text: 'Temporary relief for family caregivers.',
		listTitle: 'Benefits:',
		items: ['Prevent caregiver burnout', 'Flexible scheduling', 'Peace of mind for families'],
		image: respite,
		alt: 'A young woman and an older woman smiling in a warm hug',
	},
];
