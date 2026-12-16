import Head from 'next/head';
import { INDEXABLE, SITE_URL } from '../../lib/seo/site';

const name = 'Non Nobis Studio';
const title = 'Agence web en France, sites sur mesure | Non Nobis Studio';
const description =
	'Non Nobis Studio, agence web en France. Création de sites web sur mesure : direction artistique, web design, développement WordPress et headless, animation.';
const url = `${SITE_URL}/`;
const image = `${SITE_URL}/og.jpg`;

const schema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'ProfessionalService',
			'@id': `${url}#organization`,
			name,
			alternateName: 'NNS',
			url,
			description,
			image,
			logo: `${SITE_URL}/icon.svg`,
			areaServed: { '@type': 'Country', name: 'France' },
			knowsAbout: [
				'Création de site web',
				'Web design',
				'Direction artistique',
				'WordPress',
				'WordPress headless',
				'Next.js',
			],
		},
		{
			'@type': 'WebSite',
			'@id': `${url}#website`,
			name,
			url,
			inLanguage: 'fr-FR',
			publisher: { '@id': `${url}#organization` },
		},
	],
};

export default function SEO() {
	return (
		<Head>
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta name="author" content={name} />
			<meta
				name="robots"
				content={INDEXABLE ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}
			/>
			<link rel="canonical" href={url} />
			<link rel="icon" href="/icon.svg" type="image/svg+xml" />
			<meta name="theme-color" content="#F1F3F4" />

			<meta property="og:type" content="website" />
			<meta property="og:site_name" content={name} />
			<meta property="og:locale" content="fr_FR" />
			<meta property="og:url" content={url} />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:image" content={image} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />

			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={title} />
			<meta name="twitter:description" content={description} />
			<meta name="twitter:image" content={image} />

			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>
		</Head>
	);
}
