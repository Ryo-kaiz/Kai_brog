export const TEMPLATE_CONFIG = {
	site: {
		title: 'Katabami's Blog',
		description: 'All of Mr.Katabami',
		url: 'https://katabami.xyz/brog',
		basePath: '/',
		language: 'ja',
	},
	content: {
		markdownDir: 'src/content/blog',
		pageSize: 12,
		homeLatestCount: 6,
	},
	feed: {
		title: 'KatabamiBlog RSS',
		description: 'Latest posts from KatabamiBlog.',
	},
} as const;

export const isDraft = (draft: boolean | undefined) => draft === true;
