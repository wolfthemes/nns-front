export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://nonnobis.studio').replace(
	/\/+$/,
	''
);
export const INDEXABLE = process.env.NEXT_PUBLIC_SITE_ENV === 'production';

// URL absolue d'une page dans une langue : l'anglais est à la racine, le français sous /fr.
export const localeUrl = (locale, path = '') =>
	locale === 'fr' ? `${SITE_URL}/fr${path}` : `${SITE_URL}${path || '/'}`;
