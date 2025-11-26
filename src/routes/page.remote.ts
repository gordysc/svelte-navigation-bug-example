import { query } from '$app/server';

export const getPosts = query(async () => {
	const posts = await Promise.resolve([
		{ id: 1, title: 'First Post' },
		{ id: 2, title: 'Second Post' }
	]);

	return posts;
});
