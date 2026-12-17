/* eslint-disable react/jsx-key -- tuples statiques [titre, contenu] ; la key est posée au map */
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Archivo } from 'next/font/google';
import Header from '../components/home/Header';
import home from '../components/home/Home.module.scss';
import s from '../components/legal/Legal.module.scss';
import content from '../content/home';
import { INDEXABLE, localeUrl } from '../lib/seo/site';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap' });
const email = 'contact@nonnobis.studio';
const mail = <a href={`mailto:${email}`}>{email}</a>;
const GA = Boolean(process.env.NEXT_PUBLIC_GA_ID);

// Société : données du registre des entreprises (SIREN 753 188 622).
const COPY = {
	fr: {
		title: 'Mentions légales | Non Nobis Studio',
		description: 'Mentions légales de Non Nobis Studio, agence web éditée par Brutal Design SARL.',
		back: 'Retour à l’accueil',
		sections: [
			[
				'Éditeur',
				<>
					<p>
						Non Nobis Studio est édité par Brutal Design, société à responsabilité limitée (SARL).
						<br />2 rue de la Victoire, 67190 Grendelbruch, France
					</p>
					<p>
						SIREN : 753 188 622
						<br />
						SIRET (siège) : 753 188 622 00033
						<br />
						TVA intracommunautaire : FR57 753188622
					</p>
					<p>Contact : {mail}</p>
				</>,
			],
			['Publication', <p>Directeur de la publication : Constantin Saguin, gérant.</p>],
			[
				'Hébergement',
				<p>
					Vercel Inc.
					<br />
					440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
					<br />
					<a href="https://vercel.com">vercel.com</a>
				</p>,
			],
			[
				'Propriété intellectuelle',
				<>
					<p>
						Le design, les textes et le code de ce site sont la propriété de Brutal Design, sauf
						mention contraire. Toute reproduction sans autorisation écrite est interdite.
					</p>
					<p>
						Les marques, logos et visuels des projets présentés appartiennent à leurs titulaires
						respectifs.
					</p>
				</>,
			],
			[
				'Données personnelles',
				<>
					<p>
						Ce site n’a ni formulaire, ni compte utilisateur, ni cookie publicitaire. Il utilise
						Vercel Speed Insights pour mesurer ses performances, sans cookie, et l’hébergeur traite
						les données techniques nécessaires à son fonctionnement (dont l’adresse IP).
					</p>
					{GA && (
						<p>
							Il utilise aussi Google Analytics (Google Ireland Ltd.) pour mesurer son audience. Ce
							service dépose des cookies et peut transférer des données vers les États-Unis.
						</p>
					)}
					<p>
						Si vous nous écrivez, votre adresse et votre message servent uniquement à vous répondre.
						Vous pouvez demander l’accès, la rectification ou la suppression de vos données à {mail}
						, et saisir la <a href="https://www.cnil.fr">CNIL</a> en cas de difficulté.
					</p>
				</>,
			],
		],
	},
	en: {
		title: 'Legal notice | Non Nobis Studio',
		description: 'Legal notice of Non Nobis Studio, a web agency published by Brutal Design SARL.',
		back: 'Back to home',
		sections: [
			[
				'Publisher',
				<>
					<p>
						Non Nobis Studio is published by Brutal Design, a French limited liability company
						(SARL).
						<br />2 rue de la Victoire, 67190 Grendelbruch, France
					</p>
					<p>
						SIREN: 753 188 622
						<br />
						SIRET (head office): 753 188 622 00033
						<br />
						EU VAT number: FR57 753188622
					</p>
					<p>Contact: {mail}</p>
				</>,
			],
			['Publication', <p>Publication director: Constantin Saguin, managing director.</p>],
			[
				'Hosting',
				<p>
					Vercel Inc.
					<br />
					440 N Barranca Avenue #4133, Covina, CA 91723, United States
					<br />
					<a href="https://vercel.com">vercel.com</a>
				</p>,
			],
			[
				'Intellectual property',
				<>
					<p>
						The design, texts and code of this site are the property of Brutal Design unless stated
						otherwise. Any reproduction without written permission is prohibited.
					</p>
					<p>
						Brands, logos and visuals of the featured projects belong to their respective owners.
					</p>
				</>,
			],
			[
				'Personal data',
				<>
					<p>
						This site has no form, no user account and no advertising cookie. It uses Vercel Speed
						Insights to measure performance, without cookies, and the host processes the technical
						data needed to run the site (including the IP address).
					</p>
					{GA && (
						<p>
							It also uses Google Analytics (Google Ireland Ltd.) to measure its audience. This
							service sets cookies and may transfer data to the United States.
						</p>
					)}
					<p>
						If you write to us, your address and message are used only to reply. You can ask for
						access, correction or deletion of your data at {mail}, and lodge a complaint with the
						French authority, the <a href="https://www.cnil.fr/en">CNIL</a>.
					</p>
				</>,
			],
		],
	},
};

export default function MentionsLegales() {
	const { locale } = useRouter();
	const c = COPY[locale] ?? COPY.en;
	const nav = (content[locale] ?? content.en).nav;
	const url = localeUrl(locale, '/mentions-legales');

	return (
		<div className={`${archivo.className} ${home.page}`}>
			<Head>
				<title>{c.title}</title>
				<meta name="description" content={c.description} />
				<meta name="robots" content={INDEXABLE ? 'index, follow' : 'noindex, nofollow'} />
				<link rel="canonical" href={url} />
				<link rel="alternate" hrefLang="en" href={localeUrl('en', '/mentions-legales')} />
				<link rel="alternate" hrefLang="fr" href={localeUrl('fr', '/mentions-legales')} />
				<link rel="alternate" hrefLang="x-default" href={localeUrl('en', '/mentions-legales')} />
				<link rel="icon" href="/icon.svg" type="image/svg+xml" />
			</Head>

			<Header nav={nav} />

			<main className={s.main}>
				<h1>{locale === 'fr' ? 'Mentions légales' : 'Legal notice'}</h1>
				{c.sections.map(([title, body]) => (
					<section key={title}>
						<h2>{title}</h2>
						<div>{body}</div>
					</section>
				))}
			</main>

			<footer className={`${home.footer} ${s.footer}`}>
				<a href={`mailto:${email}`}>{email}</a>
				<span>© 2026 Non Nobis Studio</span>
				<Link href="/">{c.back}</Link>
			</footer>
		</div>
	);
}
