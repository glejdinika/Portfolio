import { json } from '@sveltejs/kit';
import { readMessages } from '$lib/server/message-store';
import { ADMIN_SESSION_COOKIE, isValidAdminSessionToken } from '$lib/server/admin-auth';

/** @type {import('./$types').RequestHandler} */
export async function GET({ cookies }) {
	const sessionToken = cookies.get(ADMIN_SESSION_COOKIE);

	if (!isValidAdminSessionToken(sessionToken)) {
		return json({ message: 'Unauthorized' }, { status: 401 });
	}

	const messages = await readMessages();
	return json({ messages });
}
