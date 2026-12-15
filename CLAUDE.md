# CLAUDE.md

Headless front end for **Non Nobis Studio** (web agency / portfolio): Faust.js on Next.js (Pages Router), content from the `agence` site of the seijaku multisite over WPGraphQL. Same stack as `cs-front` (CV site) and `rectangulo.com.mx`, with a single placeholder home page.

- Back end: theme `nns-headless-theme`, plugins `wolf-portfolio`, WPGraphQL, FaustWP (see `seijaku-stores-infra`).
- Env: copy `.env.local.sample` to `.env.local`; `NEXT_PUBLIC_WORDPRESS_URL` = WP origin incl. site path, `FAUST_SECRET_KEY` from WP Settings > Faust.
- Routing is delegated to Faust (`pages/[...wordpressNode].js`); templates live in `wp-templates/` and are registered in `wp-templates/index.js`.
- After the WP site exists: `npm run generate` to fill `possibleTypes.json`.
- Tabs for indentation (`.editorconfig`).
