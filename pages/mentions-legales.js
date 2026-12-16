import Head from 'next/head';
import Link from 'next/link';
import { Archivo } from 'next/font/google';
import home from '../components/home/Home.module.scss';
import s from '../components/legal/Legal.module.scss';
import { INDEXABLE, SITE_URL } from '../lib/seo/site';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap' });
const email = 'contact@nonnobis.studio';

export default function MentionsLegales() {
	return (
		<div className={`${archivo.className} ${home.page}`}>
			<Head>
				<title>Mentions légales | Non Nobis Studio</title>
				<meta
					name="description"
					content="Mentions légales de Non Nobis Studio, agence web éditée par Brutal Design SARL."
				/>
				<meta name="robots" content={INDEXABLE ? 'index, follow' : 'noindex, nofollow'} />
				<link rel="canonical" href={`${SITE_URL}/mentions-legales`} />
				<link rel="icon" href="/icon.svg" type="image/svg+xml" />
			</Head>

			<header className={home.header}>
				<Link href="/" aria-label="NNS, Non Nobis Studio">
					NNS
				</Link>
				<nav aria-label="Navigation principale">
					<Link href="/#projets">Projets</Link>
					<Link href="/#studio">Studio</Link>
					<Link href="/#contact" className={home.pill}>
						Contact
					</Link>
				</nav>
			</header>

			<main className={s.main}>
				<h1>Mentions légales</h1>
				<section>
					<h2>Éditeur</h2>
					<div>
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
						<p>
							Contact : <a href={`mailto:${email}`}>{email}</a>
						</p>
					</div>
				</section>
				<section>
					<h2>Publication</h2>
					<div>
						<p>Directeur de la publication : Constantin Saguin, gérant.</p>
					</div>
				</section>
				<section>
					<h2>Hébergement</h2>
					<div>
						<p>
							Vercel Inc.
							<br />
							440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
							<br />
							<a href="https://vercel.com">vercel.com</a>
						</p>
					</div>
				</section>
				<section>
					<h2>Propriété intellectuelle</h2>
					<div>
						<p>
							Le design, les textes et le code de ce site sont la propriété de Brutal Design, sauf
							mention contraire. Toute reproduction sans autorisation écrite est interdite.
						</p>
						<p>
							Les marques, logos et visuels des projets présentés appartiennent à leurs titulaires
							respectifs.
						</p>
					</div>
				</section>
				<section>
					<h2>Données personnelles</h2>
					<div>
						<p>
							Ce site n’a ni formulaire, ni compte utilisateur, ni cookie publicitaire. Il utilise
							Vercel Speed Insights pour mesurer ses performances, sans cookie, et l’hébergeur
							traite les données techniques nécessaires à son fonctionnement (dont l’adresse IP).
						</p>
						{process.env.NEXT_PUBLIC_GA_ID && (
							<p>
								Il utilise aussi Google Analytics (Google Ireland Ltd.) pour mesurer son audience.
								Ce service dépose des cookies et peut transférer des données vers les États-Unis.
							</p>
						)}
						<p>
							Si vous nous écrivez, votre adresse et votre message servent uniquement à vous
							répondre. Vous pouvez demander l’accès, la rectification ou la suppression de vos
							données à <a href={`mailto:${email}`}>{email}</a>, et saisir la{' '}
							<a href="https://www.cnil.fr">CNIL</a> en cas de difficulté.
						</p>
					</div>
				</section>
			</main>

			<footer className={`${home.footer} ${s.footer}`}>
				<a href={`mailto:${email}`}>{email}</a>
				<span>© 2026 Non Nobis Studio</span>
				<Link href="/">Retour à l’accueil</Link>
			</footer>
		</div>
	);
}
