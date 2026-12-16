import { SITE_URL } from '../lib/seo/site';

export default function Sitemap() {}

// ponytail: une seule page pour l'instant ; ajouter les URLs ici quand il y en aura d'autres.
export function getServerSideProps({ res }) {
	res.setHeader('Content-Type', 'application/xml');
	res.write(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc></url></urlset>\n`
	);
	res.end();
	return { props: {} };
}
