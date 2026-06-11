import type { VercelRequest, VercelResponse } from '@vercel/node';
import { env } from '../../be/src/config/env.js';
import { questionService } from '../../be/src/modules/question/questions.service.js';
import { prisma } from '../../be/src/lib/prisma.js';

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
	res.setHeader('Access-Control-Allow-Origin', env.resolveCorsOrigin(req.headers.origin));
	res.setHeader('Vary', 'Origin');
	res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
	setCorsHeaders(req, res);

	if (req.method === 'OPTIONS') {
		res.status(204).end();
		return;
	}

	try {
		if (req.method !== 'GET') {
			res.status(405).json({ error: 'Method not allowed' });
			return;
		}

		const idValue = req.query.id;
		const id = Array.isArray(idValue) ? idValue[0] : idValue;

		if (!id) {
			res.status(400).json({ error: 'Invalid ID' });
			return;
		}

		const question = await questionService.getById(id);
		res.status(200).json({ success: true, data: question });
	} catch (e) {
		const message = e instanceof Error ? e.message : 'Unknown error';
		res.status(500).json({ error: message });
	} finally {
		await prisma.$disconnect();
	}
}