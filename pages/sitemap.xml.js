import { localeUrl } from '../lib/seo/site';

export default function Sitemap() {}

// ponytail: liste en dur, ajouter les nouvelles pages ici (chemin sans langue).
const paths = ['', '/mentions-legales'];

// Une entrée par langue, chacune avec ses alternates (hreflang).
const entry = (locale, path) =>
	`<url><loc>${localeUrl(locale, path)}</loc>` +
	['en', 'fr']
		.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${localeUrl(l, path)}"/>`)
		.join('') +
	`<xhtml:link rel="alternate" hreflang="x-default" href="${localeUrl('en', path)}"/></url>`;

export function getServerSideProps({ res }) {
	res.setHeader('Content-Type', 'application/xml');
	res.write(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${paths
			.flatMap((path) => ['en', 'fr'].map((locale) => entry(locale, path)))
			.join('')}</urlset>\n`
	);
	res.end();
	return { props: {} };
}
