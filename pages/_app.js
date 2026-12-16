import '../faust.config';
import { useEffect } from 'react';
import Router from 'next/router';
import { getLenis, initSmoothScroll } from '../lib/scroll';
import 'lenis/dist/lenis.css';
import Head from 'next/head';
import Script from 'next/script';
import { FaustProvider } from '@faustwp/core';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '@faustwp/core/dist/css/toolbar.css';
import '../styles/global.scss';

// Google Analytics, comme cs-front : rien n'est chargé tant que NEXT_PUBLIC_GA_ID
// n'est pas définie (à mettre sur Vercel en Production uniquement, puis redéployer).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function MyApp({ Component, pageProps }) {
	useEffect(() => {
		initSmoothScroll();

		// Nouvelle page sans ancre : on coupe l'élan de Lenis, sinon il
		// continue vers sa cible et la page ne s'ouvre pas tout en haut.
		const toTop = (url) => {
			const lenis = getLenis();
			if (!lenis || url.includes('#')) return;
			// stop/start annule l'animation en cours, même si elle visait déjà 0.
			lenis.stop();
			lenis.start();
			lenis.scrollTo(0, { immediate: true, force: true });
		};
		Router.events.on('routeChangeComplete', toTop);
		return () => Router.events.off('routeChangeComplete', toTop);
	}, []);

	return (
		<FaustProvider pageProps={pageProps}>
			<Head>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>
			{GA_ID && (
				<>
					<Script
						src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
						strategy="afterInteractive"
					/>
					<Script id="gtag-init" strategy="afterInteractive">
						{`window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', '${GA_ID}');`}
					</Script>
				</>
			)}
			<Component {...pageProps} />
			<SpeedInsights />
		</FaustProvider>
	);
}
