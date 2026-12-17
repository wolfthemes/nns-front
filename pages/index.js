import '../faust.config';
import { getApolloClient } from '@faustwp/core';
import Home from '../components/home/Home';
import content from '../content/home';
import { PROJECTS_QUERY, withProjects } from '../lib/projects';

export default Home;

export async function getStaticProps({ locale }) {
	let data = null;
	try {
		({ data } = await getApolloClient().query({ query: PROJECTS_QUERY, fetchPolicy: 'no-cache' }));
	} catch (error) {
		// En production, une revalidation ISR qui échoue garde la dernière page valide.
		// Au build, on retombe sur le contenu local pour ne pas bloquer le déploiement.
		const building = process.env.NEXT_PHASE === 'phase-production-build';
		if (process.env.NEXT_PUBLIC_SITE_ENV === 'production' && !building) throw error;
		console.warn(`WordPress injoignable, contenu local utilisé : ${error.message}`);
	}
	return { props: { content: withProjects(content[locale] ?? content.en, data) }, revalidate: 60 };
}
