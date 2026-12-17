import { useQuery } from '@apollo/client';
import { useRouter } from 'next/router';
import Home from '../components/home/Home';
import content from '../content/home';
import { PROJECTS_QUERY, withProjects } from '../lib/projects';

export default function FrontPage() {
	const { locale } = useRouter();
	const { data } = useQuery(FrontPage.query);
	return <Home content={withProjects(content[locale] ?? content.en, data)} />;
}

FrontPage.query = PROJECTS_QUERY;
