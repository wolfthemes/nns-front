import Link from 'next/link';
import { useRouter } from 'next/router';
import s from './Home.module.scss';

// `home` : sur l'accueil les liens sont des ancres (Lenis les anime), ailleurs ils pointent vers l'accueil.
export default function Header({ nav, home = false }) {
	const { locale, asPath } = useRouter();
	const other = locale === 'fr' ? 'en' : 'fr';
	const A = home ? 'a' : Link;
	const base = home ? '' : '/';

	return (
		<header className={s.header}>
			<A href={home ? '#top' : '/'} aria-label="NNS, Non Nobis Studio">
				NNS
			</A>
			<nav aria-label={nav.label}>
				<A href={`${base}#projets`}>{nav.projects}</A>
				<A href={`${base}#studio`}>{nav.studio}</A>
				<A href={`${base}#contact`} className={s.pill}>
					{nav.contact}
				</A>
				{/* NEXT_LOCALE garde le choix explicite : proxy.js ne redirige plus ensuite. */}
				<Link
					href={asPath.split('#')[0]}
					locale={other}
					hrefLang={other}
					className={s.lang}
					onClick={() => {
						document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`;
					}}
				>
					<span className={locale !== 'fr' ? s.current : undefined}>EN</span> |{' '}
					<span className={locale === 'fr' ? s.current : undefined}>FR</span>
				</Link>
			</nav>
		</header>
	);
}
