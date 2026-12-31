export interface Field {
	name: string;
	label: string;
	type?: 'text' | 'email' | 'tel' | 'number' | 'select' | 'radio';
	required?: boolean;
	placeholder?: string;
	options?: string[];
	/** Columns taken out of 4. Defaults to the full row. */
	span?: 2;
}

export const intakeFields: Field[] = [
	{ name: 'service-for', label: 'Who is the service for?', type: 'select', required: true, options: ['Myself', 'Parent', 'Spouse', 'Someone else'] },
	{ name: 'service-type', label: 'Type of Service Needed', type: 'select', required: true, options: ['Non-Medical Care Service', 'Shared Independent Housing', 'ComfortLine (Coming Soon)'] },
	{ name: 'urgency', label: 'How quickly do you need to find an option?', type: 'select', required: true, options: ['Immediately', 'Within 7 days', 'Within 30 days'] },
	{ name: 'name', label: 'Name', required: true, placeholder: 'Enter your name' },
	{ name: 'age', label: 'Age', type: 'number', required: true },
	{ name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female'] },
	{ name: 'point-of-contact', label: 'Point of Contact' },
	{ name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email' },
	{ name: 'phone', label: 'Phone Number', type: 'tel', required: true, placeholder: 'Enter your phone' },
	{ name: 'living-situation', label: 'Current living situation?', type: 'radio', options: ['Live Alone at Home', 'Living with Family', 'In Hospital', 'Assisted Living/ Independent Living', 'Shelter', 'Homeless'] },
	{ name: 'payment', label: 'How will service be paid for?', type: 'radio', options: ['Private Funds', 'Family Contributions', 'Long-Term Care Insurance', 'Other (SSI/SSDI/ Reverse Mortgage/ VA Aid and Attendance, etc)'] },
	{ name: 'budget', label: 'Budget (Monthly)', type: 'number' },
	{ name: 'location', label: 'Location where service is needed' },
];

export const newsletterFields: Field[] = [
	{ name: 'name', label: 'Name', required: true, placeholder: 'Enter your name', span: 2 },
	{ name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email', span: 2 },
];
