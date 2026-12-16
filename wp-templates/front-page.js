import { useQuery } from '@apollo/client';
import Home from '../components/home/Home';
import content from '../content/home';
import { PROJECTS_QUERY, withProjects } from '../lib/projects';

export default function FrontPage() {
	const { data } = useQuery(FrontPage.query);
	return <Home content={withProjects(content, data)} />;
}

FrontPage.query = PROJECTS_QUERY;
