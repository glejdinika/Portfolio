import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const STORE_PATH = join(process.cwd(), 'data', 'messages.json');

async function ensureStoreFile() {
	await mkdir(dirname(STORE_PATH), { recursive: true });

	try {
		await readFile(STORE_PATH, 'utf8');
	} catch {
		await writeFile(STORE_PATH, '[]', 'utf8');
	}
}

export async function readMessages() {
	await ensureStoreFile();
	const raw = await readFile(STORE_PATH, 'utf8');

	try {
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}

export async function saveMessage(message) {
	const messages = await readMessages();
	messages.unshift(message);
	await writeFile(STORE_PATH, JSON.stringify(messages, null, 2), 'utf8');
}
