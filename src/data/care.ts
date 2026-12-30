import companion from '../assets/photos/companion-care.jpg';
import housekeeping from '../assets/photos/light-housekeeping.jpg';
import personal from '../assets/photos/personal-care.jpg';
import respite from '../assets/photos/respite-care.jpg';

/** The four kinds of home care, on the Home Care Services and Our Services pages. */
export const care = [
	{
		title: 'Companion Care',
		text: 'Friendly companionship that helps reduce loneliness and promotes emotional well-being.',
		listTitle: 'Includes:',
		items: ['Conversation and companionship', 'Recreational activities', 'Errands and transportation', 'Meal companionship'],
		image: companion,
	},
	{
		title: 'Personal Care Assistance',
		text: 'Support with essential daily activities while maintaining dignity and respect.',
		listTitle: 'Includes:',
		items: ['Bathing and grooming', 'Dressing assistance', 'Mobility assistance', 'Toileting support'],
		image: personal,
	},
	{
		title: 'Light Housekeeping',
		text: 'Maintaining a clean, safe living environment.',
		listTitle: 'Includes:',
		items: ['Laundry/folding/ironing', 'Dishwashing', 'Tidying and organization', 'General cleaning and vacuuming', 'Dusting'],
		image: housekeeping,
	},
	{
		title: 'Respite Care',
		text: 'Temporary relief for family caregivers.',
		listTitle: 'Benefits:',
		items: ['Prevent caregiver burnout', 'Flexible scheduling', 'Peace of mind for families'],
		image: respite,
	},
];
