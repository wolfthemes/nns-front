export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://nonnobis.studio').replace(
	/\/+$/,
	''
);
export const INDEXABLE = process.env.NEXT_PUBLIC_SITE_ENV === 'production';
