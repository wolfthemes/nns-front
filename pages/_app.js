import '../faust.config';
import { useEffect } from 'react';
import { initSmoothScroll } from '../lib/scroll';
import 'lenis/dist/lenis.css';
import Head from 'next/head';
import { FaustProvider } from '@faustwp/core';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '@faustwp/core/dist/css/toolbar.css';
import '../styles/global.scss';

export default function MyApp({ Component, pageProps }) {
	useEffect(() => {
		initSmoothScroll();
	}, []);

	return (
		<FaustProvider pageProps={pageProps}>
			<Head>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>
			<Component {...pageProps} />
			<SpeedInsights />
		</FaustProvider>
	);
}
