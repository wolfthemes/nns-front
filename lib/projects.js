import { gql } from '@apollo/client';

// `work` vient de wolf-portfolio, exposé à WPGraphQL par nns-headless-theme.
// Secteur = workTypes, nature du travail = workSkills, image = image mise en avant.
export const PROJECTS_QUERY = gql`
	query GetHomeProjects {
		works(first: 3) {
			nodes {
				title
				workTypes {
					nodes {
						name
					}
				}
				workSkills {
					nodes {
						name
					}
				}
				featuredImage {
					node {
						sourceUrl
						altText
					}
				}
			}
		}
	}
`;

const names = (terms) => terms?.nodes?.map((t) => t.name).join(', ') ?? '';

export function toProjects(data) {
	return (data?.works?.nodes ?? [])
		.filter((w) => w.featuredImage?.node?.sourceUrl)
		.map((w) => ({
			title: w.title ?? '',
			sector: names(w.workTypes),
			work: names(w.workSkills),
			image: {
				src: w.featuredImage.node.sourceUrl,
				alt: w.featuredImage.node.altText ?? '',
				// ponytail: pas de champ point focal dans le thème, à ajouter si un cadrage le demande.
				focal: '50% 50%',
			},
		}));
}

export function withProjects(content, data) {
	const projects = toProjects(data);
	return projects.length ? { ...content, projects } : content;
}
