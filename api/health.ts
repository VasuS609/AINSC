import type { VercelRequest, VercelResponse } from '@vercel/node';
import { env } from '../be/src/config/env.js';
import { prisma } from '../be/src/lib/prisma.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
	res.setHeader('Access-Control-Allow-Origin', env.resolveCorsOrigin(req.headers.origin));
	res.setHeader('Vary', 'Origin');
	res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

	if (req.method === 'OPTIONS') {
		res.status(204).end();
		return;
	}

	try {
		res.status(200).json({ success: true, data: { status: 'ok' } });
	} catch (e) {
		const message = e instanceof Error ? e.message : 'Unknown error';
		res.status(500).json({ error: message });
	} finally {
		await prisma.$disconnect();
	}
}