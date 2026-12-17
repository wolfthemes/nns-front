const { withFaust, getWpHostname } = require('@faustwp/core');
const { createSecureHeaders } = require('next-secure-headers');
const path = require('node:path');

const wordpressUrl = new URL(process.env.NEXT_PUBLIC_WORDPRESS_URL);

// Indexable = déploiement de production Vercel (branche main) : rien à configurer.
// Previews (stage), builds locaux et dev restent en noindex.
const isProduction = process.env.VERCEL_ENV === 'production';

/**
 * @type {import('next').NextConfig}
 **/
module.exports = withFaust({
	reactStrictMode: true,
	env: { NEXT_PUBLIC_SITE_ENV: isProduction ? 'production' : '' },
	// geist and ogl ship files Next must transpile.
	transpilePackages: ['geist', 'ogl'],
	// ponytail: inotify doesn't fire on WSL2's /mnt/c, so poll in dev.
	webpack: (config, { dev }) => {
		config.resolve.alias.styles = path.join(__dirname, 'styles');
		if (dev) {
			config.watchOptions = { poll: 800, aggregateTimeout: 300 };
		}
		return config;
	},
	sassOptions: {
		loadPaths: [__dirname, 'node_modules'],
	},
	i18n: {
		locales: ['en', 'fr'],
		defaultLocale: 'en',
		// La détection est faite par proxy.js (pays) ; celle de Next entrerait en conflit.
		localeDetection: false,
	},
	images: {
		remotePatterns: [
			{
				protocol: wordpressUrl.protocol.replace(':', ''),
				hostname: getWpHostname(),
				port: wordpressUrl.port,
				pathname: '/wp-content/uploads/**',
			},
			// Bedrock : les médias sont sous /app/uploads, sur l'origine WP ou le domaine statique.
			{
				protocol: wordpressUrl.protocol.replace(':', ''),
				hostname: getWpHostname(),
				port: wordpressUrl.port,
				pathname: '/app/uploads/**',
			},
			{ protocol: 'https', hostname: 'static.seijakustores.com', pathname: '/app/uploads/**' },
		],
	},
	async headers() {
		return [
			// Keep every non-production deploy out of the index.
			...(isProduction
				? []
				: [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]),
			{
				source: '/:path*',
				headers: createSecureHeaders({ xssProtection: false }),
			},
		];
	},
});
