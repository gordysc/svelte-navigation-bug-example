import { query } from '$app/server';

export const getCourses = query(async () => {
	const courses = await Promise.resolve([
		{ id: 1, title: 'Course 1' },
		{ id: 2, title: 'Course 2' },
		{ id: 3, title: 'Course 3' }
	]);
	return courses;
});
