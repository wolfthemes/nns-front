// Contenu local, à la forme attendue du futur retour WordPress.
const home = {
	heroImage: {
		src: '/img/sable.jpg',
		alt: 'Portrait tiré du thème Sable',
		focal: '50% 34%',
	},
	title: 'Des sites web sur mesure, pensés pour durer.',
	intro:
		'Votre site, c’est souvent la première impression. On le dessine, on le développe, et on vous le livre rapide et simple à gérer.',
	paragraph:
		'Direction artistique, design, développement WordPress, animation. Un seul interlocuteur du premier croquis à la mise en ligne, et peu de projets à la fois pour que chacun ait toute la place.',
	projectsTitle: 'Derniers Projets.',
	projects: [
		{
			title: 'Rectángulo',
			wordmark: { text: 'REECTANGULOO', font: 'stretch' },
			sector: 'Production audiovisuelle, Guadalajara',
			work: 'Site WordPress, animation',
			image: { src: '/img/rectangulo-plateau.jpg', alt: '', focal: '50% 45%' },
		},
		{
			title: 'AMLA',
			logo: { src: '/img/logos/amla.svg', ratio: 572 / 125 },
			sector: 'Atelier d’architecture',
			work: 'Site WordPress headless, portfolio',
			image: { src: '/img/amla-villa.jpg', alt: '', focal: '50% 28%' },
		},
		{
			title: 'Sable',
			wordmark: { text: 'sable', font: 'urbanist' },
			sector: 'Mode, portfolio et boutique',
			work: 'Thème WordPress',
			image: { src: '/img/sable-golden.jpg', alt: '', focal: '50% 24%' },
		},
	],
	cta: {
		title: 'Parlons de votre projet.',
		text: 'Un projet en tête ? Racontez-le-nous, même en deux lignes.',
		label: 'Écrivez-nous',
		email: 'contact@nonnobis.studio',
	},
};

export default home;
