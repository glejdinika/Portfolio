import { createHmac, timingSafeEqual } from 'node:crypto';
import { env } from '$env/dynamic/private';

const SESSION_TTL_SECONDS = 60 * 60 * 12;

function getAdminPassword() {
	return env.ADMIN_PASSWORD || 'change-this-admin-password';
}

function getSessionSecret() {
	return env.ADMIN_SESSION_SECRET || 'change-this-admin-session-secret';
}

function hmac(value) {
	return createHmac('sha256', getSessionSecret()).update(value).digest('hex');
}

export function isValidAdminPassword(password) {
	if (!password) return false;
	const given = Buffer.from(password);
	const expected = Buffer.from(getAdminPassword());
	if (given.length !== expected.length) return false;
	return timingSafeEqual(given, expected);
}

export function createAdminSessionToken() {
	const issuedAt = Math.floor(Date.now() / 1000).toString();
	const signature = hmac(issuedAt);
	return `${issuedAt}.${signature}`;
}

export function isValidAdminSessionToken(token) {
	if (!token || typeof token !== 'string') return false;
	const [issuedAt, signature] = token.split('.');
	if (!issuedAt || !signature) return false;
	if (!/^\d+$/.test(issuedAt)) return false;

	const expectedSignature = hmac(issuedAt);
	const given = Buffer.from(signature);
	const expected = Buffer.from(expectedSignature);
	if (given.length !== expected.length) return false;
	if (!timingSafeEqual(given, expected)) return false;

	const age = Math.floor(Date.now() / 1000) - Number(issuedAt);
	return age >= 0 && age <= SESSION_TTL_SECONDS;
}

export const ADMIN_SESSION_COOKIE = 'admin_session';
export const ADMIN_SESSION_MAX_AGE = SESSION_TTL_SECONDS;
