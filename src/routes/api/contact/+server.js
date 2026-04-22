import { json } from '@sveltejs/kit';
import { saveMessage } from '$lib/server/message-store';

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, getClientAddress }) {
	let payload;

	try {
		payload = await request.json();
	} catch {
		return json({ message: 'Invalid request body.' }, { status: 400 });
	}

	const name = String(payload?.name || '').trim();
	const email = String(payload?.email || '').trim();
	const company = String(payload?.company || '').trim();
	const subject = String(payload?.subject || '').trim();
	const message = String(payload?.message || '').trim();

	if (!name || !email || !subject || !message) {
		return json({ message: 'Please complete all required fields.' }, { status: 400 });
	}

	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailPattern.test(email)) {
		return json({ message: 'Please provide a valid email address.' }, { status: 400 });
	}

	await saveMessage({
		id: crypto.randomUUID(),
		createdAt: new Date().toISOString(),
		name,
		email,
		company,
		subject,
		message,
		ip: getClientAddress(),
		userAgent: request.headers.get('user-agent') || 'Unknown'
	});

	return json({ ok: true });
}
