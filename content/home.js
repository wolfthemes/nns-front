// Contenu local par langue, à la forme attendue du futur retour WordPress.
// Les médias et l'email sont communs ; seuls les textes changent.
const media = {
	heroImage: { src: '/img/sable.jpg', focal: '50% 34%' },
	projects: [
		{
			title: 'Rectángulo',
			wordmark: { text: 'REECTANGULOO', font: 'stretch' },
			url: 'https://rectangulo-com-mx.vercel.app/',
			image: { src: '/img/rectangulo-plateau.jpg', alt: '', focal: '50% 45%' },
		},
		{
			title: 'AMLA',
			logo: { src: '/img/logos/amla.svg', ratio: 572 / 125 },
			url: 'https://ml-archi-frontend-eight.vercel.app/',
			image: { src: '/img/amla-villa.jpg', alt: '', focal: '50% 28%' },
		},
		{
			title: 'Sable',
			wordmark: { text: 'sable', font: 'urbanist' },
			url: 'https://preview.wolfthemes.store/sable/landing/',
			image: { src: '/img/sable-golden.jpg', alt: '', focal: '50% 24%' },
		},
	],
	email: 'contact@nonnobis.studio',
};

const copy = {
	fr: {
		heroAlt: 'Portrait tiré du thème Sable',
		title: 'Des sites web sur mesure, pensés pour durer.',
		intro:
			'Votre site, c’est souvent la première impression. On le dessine, on le développe, et on vous le livre rapide et simple à gérer.',
		paragraph:
			'Direction artistique, design, développement WordPress, animation. Un seul interlocuteur du premier croquis à la mise en ligne, et peu de projets à la fois pour que chacun ait toute la place.',
		projectsTitle: 'Derniers Projets.',
		projects: [
			['Production audiovisuelle, Guadalajara', 'Site WordPress, animation'],
			['Atelier d’architecture', 'Site WordPress headless, portfolio'],
			['Mode, portfolio et boutique', 'Thème WordPress'],
		],
		cta: {
			title: 'Parlons de votre projet.',
			text: 'Un projet en tête ? Racontez-le-nous, même en deux lignes.',
			label: 'Écrivez-nous',
		},
		nav: {
			label: 'Navigation principale',
			projects: 'Projets',
			studio: 'Studio',
			contact: 'Contact',
		},
		viewProjects: 'Voir les projets',
		visit: 'Voir le site',
		legal: 'Mentions légales',
	},
	en: {
		heroAlt: 'Portrait from the Sable theme',
		title: 'Custom websites, built to last.',
		intro:
			'Your website is often the first impression. We design it, we build it, and we hand it over fast and simple to manage.',
		paragraph:
			'Art direction, design, WordPress development, animation. One point of contact from the first sketch to launch, and few projects at a time so each one gets all the room it needs.',
		projectsTitle: 'Latest Projects.',
		projects: [
			['Film production, Guadalajara', 'WordPress site, animation'],
			['Architecture studio', 'Headless WordPress site, portfolio'],
			['Fashion, portfolio and shop', 'WordPress theme'],
		],
		cta: {
			title: 'Let’s talk about your project.',
			text: 'Got a project in mind? Tell us about it, even in two lines.',
			label: 'Write to us',
		},
		nav: { label: 'Main navigation', projects: 'Projects', studio: 'Studio', contact: 'Contact' },
		viewProjects: 'See projects',
		visit: 'Visit site',
		legal: 'Legal notice',
	},
};

const home = Object.fromEntries(
	Object.entries(copy).map(([locale, c]) => [
		locale,
		{
			...c,
			heroImage: { ...media.heroImage, alt: c.heroAlt },
			projects: media.projects.map((p, i) => ({
				...p,
				sector: c.projects[i][0],
				work: c.projects[i][1],
			})),
			cta: { ...c.cta, email: media.email },
		},
	])
);

export default home;
