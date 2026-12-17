import Head from 'next/head';
import { useRouter } from 'next/router';
import { INDEXABLE, SITE_URL, localeUrl } from '../../lib/seo/site';

const name = 'Non Nobis Studio';
const image = `${SITE_URL}/og-hero.jpg`;

const COPY = {
	fr: {
		title: 'Agence web en France, sites sur mesure | Non Nobis Studio',
		description:
			'Non Nobis Studio, agence web en France. Création de sites web sur mesure : direction artistique, web design, développement WordPress et headless, animation.',
		ogLocale: 'fr_FR',
		inLanguage: 'fr-FR',
		knowsAbout: [
			'Création de site web',
			'Web design',
			'Direction artistique',
			'WordPress',
			'WordPress headless',
			'Next.js',
		],
	},
	en: {
		title: 'Web Agency in France, Custom Websites | Non Nobis Studio',
		description:
			'Non Nobis Studio is a web agency in France. Custom websites: art direction, web design, WordPress and headless development, animation.',
		ogLocale: 'en_US',
		inLanguage: 'en',
		knowsAbout: [
			'Website design',
			'Web design',
			'Art direction',
			'WordPress',
			'Headless WordPress',
			'Next.js',
		],
	},
};

// @id stables : l'organisation est la même dans les deux langues.
const root = `${SITE_URL}/`;
const buildSchema = (c, url) => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'ProfessionalService',
			'@id': `${root}#organization`,
			name,
			alternateName: 'NNS',
			url: root,
			description: c.description,
			image,
			logo: `${SITE_URL}/icon.svg`,
			areaServed: { '@type': 'Country', name: 'France' },
			knowsAbout: c.knowsAbout,
		},
		{
			'@type': 'WebSite',
			'@id': `${root}#website`,
			name,
			url,
			inLanguage: c.inLanguage,
			publisher: { '@id': `${root}#organization` },
		},
	],
});

export default function SEO() {
	const { locale } = useRouter();
	const c = COPY[locale] ?? COPY.en;
	const { title, description } = c;
	const url = localeUrl(locale, '');
	const schema = buildSchema(c, url);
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
			<link rel="alternate" hrefLang="en" href={localeUrl('en', '')} />
			<link rel="alternate" hrefLang="fr" href={localeUrl('fr', '')} />
			<link rel="alternate" hrefLang="x-default" href={localeUrl('en', '')} />
			<link rel="icon" href="/icon.svg" type="image/svg+xml" />
			<meta name="theme-color" content="#F1F3F4" />

			<meta property="og:type" content="website" />
			<meta property="og:site_name" content={name} />
			<meta property="og:locale" content={c.ogLocale} />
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
