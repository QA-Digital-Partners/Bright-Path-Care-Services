import companion from '../assets/photos/companion-care.jpg';
import housekeeping from '../assets/photos/light-housekeeping.jpg';
import personal from '../assets/photos/personal-care.jpg';
import respite from '../assets/photos/respite-care.jpg';

/** The four types of home care, on the Home Care Services page. */
export const care = [
	{
		title: 'Companion Care',
		text: 'Friendly companionship that helps reduce loneliness and promotes emotional well-being.',
		listTitle: 'Includes:',
		items: ['Conversation and companionship', 'Recreational activities', 'Errands and transportation', 'Meal companionship'],
		image: companion,
		alt: 'A caregiver and a woman talking on a sofa',
	},
	{
		title: 'Personal Care Assistance',
		text: 'Support with essential daily activities while maintaining dignity and respect.',
		listTitle: 'Includes:',
		items: ['Bathing and grooming', 'Dressing assistance', 'Mobility assistance', 'Toileting support'],
		image: personal,
		alt: 'A caregiver helping a senior woman get dressed',
		position: 'center 25%',
	},
	{
		title: 'Light Housekeeping',
		text: 'Help maintaining a clean, safe living environment.',
		listTitle: 'Includes:',
		items: ['Laundry, folding, and ironing', 'Dishwashing', 'Tidying and organization', 'General cleaning and vacuuming', 'Dusting'],
		image: housekeeping,
		alt: 'A caregiver washing the dishes next to a senior woman',
	},
	{
		title: 'Respite Care',
		text: 'Temporary relief for family caregivers.',
		listTitle: 'Benefits:',
		items: ['Prevent caregiver burnout', 'Flexible scheduling', 'Peace of mind for families'],
		image: respite,
		alt: 'A caregiver helping a senior man with a walker',
		position: 'center top',
	},
];
