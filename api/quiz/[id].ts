import type { VercelRequest, VercelResponse } from '@vercel/node';
import { env } from '../../be/src/config/env.js';
import { quizService } from '../../be/src/modules/quiz/quiz.service.js';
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

		const slugValue = req.query.id;
		const slug = Array.isArray(slugValue) ? slugValue[0] : slugValue;

		if (!slug) {
			res.status(400).json({ error: 'Slug is required' });
			return;
		}

		const quiz = await quizService.getQuiz(slug);
		res.status(200).json({ success: true, data: quiz });
	} catch (e) {
		const message = e instanceof Error ? e.message : 'Unknown error';
		if (message === 'Quiz not found') {
			res.status(404).json({ error: message });
			return;
		}

		res.status(500).json({ error: message });
	} finally {
		await prisma.$disconnect();
	}
}