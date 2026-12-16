import { SITE_URL } from '../lib/seo/site';

export default function Sitemap() {}

// ponytail: liste en dur, ajouter les nouvelles pages ici.
const paths = ['/', '/mentions-legales'];
export function getServerSideProps({ res }) {
	res.setHeader('Content-Type', 'application/xml');
	res.write(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${SITE_URL}${path}</loc></url>`).join('')}</urlset>\n`
	);
	res.end();
	return { props: {} };
}
