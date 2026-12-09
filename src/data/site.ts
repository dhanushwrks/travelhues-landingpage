export const siteName = 'TravelHues';

export const description =
	'AI and travel expertise, together. Co-create your plan with a companion and travel creators, then keep itinerary, tickets, visa and forex in one place.';

export const title = 'TravelHues — Plan with AI and people who have been there';

export const webAppUrl = 'https://travelhues.vercel.app';

export const pillars = [
	{
		index: '01',
		icon: 'expert',
		title: 'AI, with someone who has been there',
		body: 'The companion drafts fast. Travel creators who know the street correct it. You leave with a plan that is quick and true.',
		tint: 'bg-blush',
		bar: 'bg-brand',
	},
	{
		index: '02',
		icon: 'cocreate',
		title: 'Co-create the plan with a creator.',
		body: 'Shape the days with the AI and with a travel content creator. Keep what you love, change a morning, watch the route settle.',
		tint: 'bg-tide',
		bar: 'bg-sea',
	},
	{
		index: '03',
		icon: 'desk',
		title: 'Itinerary, tickets, visa and forex',
		body: 'The practical pieces live on the same trip. Nothing important is left in a screenshot, a chat, or a second app.',
		tint: 'bg-sand',
		bar: 'bg-amber',
	},
	{
		index: '04',
		icon: 'companion',
		title: 'A companion for the hours you are away',
		body: 'On the ground, ask what is next. It already knows the plan, the bookings and the shape of the day.',
		tint: 'bg-lilac',
		bar: 'bg-violet',
	},
] as const;

export const steps = [
	{
		index: '01',
		title: 'Plan with AI and creators',
		body: 'Say where, when and how you like to travel. Start from a creator’s route or a blank page. Edit together until the days feel like yours.',
	},
	{
		index: '02',
		title: 'Book everything in one place',
		body: 'Itinerary, tickets, visa and forex sit on that same trip. Papers stay with the plan, ready when someone asks for them.',
	},
	{
		index: '03',
		title: 'Travel with your companion',
		body: 'A real-time partner for the road. Ask in the moment, drop in a booking, and follow the day one step at a time.',
	},
] as const;

export const desk = [
	{
		label: 'Itinerary',
		detail: 'Days, spots and the order of the route, with a creator’s notes underneath.',
	},
	{
		label: 'Tickets',
		detail: 'Flights, trains, stays and the things you already booked, filed on the trip.',
	},
	{
		label: 'Visa',
		detail: 'What the trip needs, and a place for the papers, beside the plan.',
	},
	{
		label: 'Forex',
		detail: 'Currency for the days ahead, arranged with the rest instead of at the last counter.',
	},
] as const;

export const creators = [
	{
		title: 'Hoi An by bicycle',
		place: 'Vietnam · 5 days',
		note: 'A slow route through the old town, markets and the lantern streets after four.',
		tint: 'bg-tide',
	},
	{
		title: 'A long weekend in Kochi',
		place: 'Kerala · 3 days',
		note: 'Fort lanes, a ferry, and the meal you should book before you land.',
		tint: 'bg-sage',
	},
	{
		title: 'Night train to Jaipur',
		place: 'Rajasthan · 4 days',
		note: 'The sleeper, the pink city at opening, and a bazaar that rewards the morning.',
		tint: 'bg-sand',
	},
] as const;

export const quotes = [
	{
		role: 'Sample · traveler',
		text: 'I want the person who rode the route and the AI that remembers the visa, in the same thread.',
	},
	{
		role: 'Sample · creator',
		text: 'People save the film and still ask me what to book. I would rather hand them the days.',
	},
	{
		role: 'Sample · travelling with friends',
		text: 'Tickets in one chat, the plan in another, forex in a third. I want that closed.',
	},
] as const;

export const faqs = [
	{
		q: 'What is TravelHues?',
		a: 'TravelHues is where AI and human travel expertise plan a trip together. You co-create the route with a companion and with travel content creators, then keep the practical pieces — itinerary, tickets, visa and forex — in one place.',
	},
	{
		q: 'How is this different from asking a chatbot for an itinerary?',
		a: 'A chatbot hands you a list and leaves. TravelHues stays for the rest of the job. Creators who have made the trip can shape the plan with you, the bookings sit on that same plan, and the companion is meant to be there while you travel.',
	},
	{
		q: 'What can I keep in one place?',
		a: 'The itinerary, tickets, visa and forex bookings, plus the papers that go with them. In the app today, a trip can already hold stays, transport, events and a document vault. Visa and forex are part of the product we are building. This page does not take those bookings.',
	},
	{
		q: 'Is the real-time AI companion available?',
		a: 'It is a core part of TravelHues. In the current mobile app the trip assistant is still marked coming soon. The waitlist on this page is how you will hear when it is ready to travel with you. The form itself does not store your email yet.',
	},
	{
		q: 'Can travel creators publish here?',
		a: 'Creators already publish stories, short hues and a studio inside the TravelHues app. This landing page does not open a separate creator application. Use the web app to see the product as it stands.',
	},
	{
		q: 'Where do I download the app?',
		a: 'The App Store and Google Play controls on this page are placeholders. They are not store links, and they do not start a download. The web app is live and linked from this page.',
	},
	{
		q: 'Does the waitlist save my email?',
		a: 'No. The form is a placeholder. It does not send or store what you type. When a real list opens, this page will say so.',
	},
	{
		q: 'Who is it for?',
		a: 'Travelers who want the plan and the practicalities in one place, and creators who want their routes used, not only watched.',
	},
] as const;
