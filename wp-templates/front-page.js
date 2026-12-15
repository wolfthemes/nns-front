import { gql, useQuery } from '@apollo/client';

// Placeholder home: proves the Faust <-> WPGraphQL link works.
export default function FrontPage() {
	const { data } = useQuery(FrontPage.query);
	const { title, description } = data?.generalSettings ?? {};

	return (
		<main className="home">
			<h1>{title ?? 'Non Nobis Studio'}</h1>
			{description && <p>{description}</p>}
		</main>
	);
}

FrontPage.query = gql`
	query GetFrontPage {
		generalSettings {
			title
			description
		}
	}
`;
