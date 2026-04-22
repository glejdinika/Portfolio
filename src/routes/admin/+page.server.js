import { fail } from '@sveltejs/kit';
import { readMessages } from '$lib/server/message-store';
import {
	ADMIN_SESSION_COOKIE,
	ADMIN_SESSION_MAX_AGE,
	createAdminSessionToken,
	isValidAdminPassword,
	isValidAdminSessionToken
} from '$lib/server/admin-auth';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
	const sessionToken = cookies.get(ADMIN_SESSION_COOKIE);
	const isAdmin = isValidAdminSessionToken(sessionToken);
	const messages = isAdmin ? await readMessages() : [];
	return { isAdmin, messages };
}

/** @type {import('./$types').Actions} */
export const actions = {
	login: async ({ request, cookies, url }) => {
		const formData = await request.formData();
		const password = String(formData.get('password') || '').trim();

		if (!isValidAdminPassword(password)) {
			return fail(401, { loginError: 'Invalid password.' });
		}

		cookies.set(ADMIN_SESSION_COOKIE, createAdminSessionToken(), {
			path: '/admin',
			httpOnly: true,
			sameSite: 'strict',
			secure: url.protocol === 'https:',
			maxAge: ADMIN_SESSION_MAX_AGE
		});

		return { success: true };
	},
	logout: async ({ cookies }) => {
		cookies.delete(ADMIN_SESSION_COOKIE, { path: '/admin' });
		return { success: true };
	}
};
