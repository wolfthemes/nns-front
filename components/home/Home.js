import Link from 'next/link';
import { MotionConfig, motion } from 'motion/react';
import ScrollFadeText from './ScrollFadeText';
import SEO from './SEO';
import RevealLines from './RevealLines';
import { Archivo } from 'next/font/google';
import HeroLettering from './HeroLettering';
import Projects from './Projects';
import Vobis from './Vobis';
import { track } from '../../lib/track';
import s from './Home.module.scss';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap' });

const reveal = {
	initial: { opacity: 0, y: 28 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.9, ease: [0.7, 0, 0.2, 1] },
};

export default function Home({ content: c }) {
	return (
		<MotionConfig reducedMotion="user">
			<div id="top" className={`${archivo.className} ${s.page}`}>
				<SEO />

				<header className={s.header}>
					<a href="#top" aria-label="NNS, Non Nobis Studio">
						NNS
					</a>
					<nav aria-label="Navigation principale">
						<a href="#projets">Projets</a>
						<a href="#studio">Studio</a>
						<a href="#contact" className={s.pill}>
							Contact
						</a>
					</nav>
				</header>
				<div className={s.hero}>
					<div className={s.letteringWrap}>
						<HeroLettering image={c.heroImage} />
					</div>
					<div className={s.tagline}>
						<motion.h1 {...reveal}>{c.title}</motion.h1>
						<a href="#projets" className={s.underline}>
							Voir les projets
						</a>
					</div>
				</div>

				<main>
					<section id="studio" className={s.studio}>
						<ScrollFadeText as="h2" text={c.intro} minOpacity={0.12} />
						<div>
							<RevealLines text={c.paragraph} />
						</div>
					</section>

					<Projects title={c.projectsTitle} projects={c.projects} />
				</main>

				<section id="contact" className={s.contact}>
					<div className={s.contactText}>
						<motion.h2 {...reveal}>{c.cta.title}</motion.h2>
						<motion.p {...reveal}>{c.cta.text}</motion.p>
					</div>
					<div className={s.vobisWrap}>
						<Vobis label={c.cta.label} email={c.cta.email} />
					</div>
					<footer className={s.footer}>
						<a
							href={`mailto:${c.cta.email}`}
							onClick={() => track('cta_click', { location: 'home_footer' })}
						>
							{c.cta.email}
						</a>
						<span>© 2026 Non Nobis Studio</span>
						<Link href="/mentions-legales">Mentions légales</Link>
					</footer>
				</section>
			</div>
		</MotionConfig>
	);
}
