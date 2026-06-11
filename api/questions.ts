import type { VercelRequest, VercelResponse } from '@vercel/node';
import { env } from '../be/src/config/env.js';
import { questionService } from '../be/src/modules/question/questions.service.js';
import { createQuestionSchema } from '../be/src/modules/question/questions.schema.js';
import { prisma } from '../be/src/lib/prisma.js';

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
	res.setHeader('Access-Control-Allow-Origin', env.resolveCorsOrigin(req.headers.origin));
	res.setHeader('Vary', 'Origin');
	res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
}

function firstQueryValue(value: string | string[] | undefined): string | undefined {
	if (Array.isArray(value)) {
		return value[0];
	}

	return value;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
	setCorsHeaders(req, res);

	if (req.method === 'OPTIONS') {
		res.status(204).end();
		return;
	}

	try {
		if (req.method === 'GET') {
			const countRaw = firstQueryValue(req.query.count as string | string[] | undefined);
			const topicRaw = firstQueryValue(req.query.topic as string | string[] | undefined);
			const difficultyRaw = firstQueryValue(req.query.difficulty as string | string[] | undefined);

			const count = typeof countRaw === 'string' ? Number.parseInt(countRaw, 10) : undefined;
			const parsedDifficulty = typeof difficultyRaw === 'string' ? difficultyRaw.toUpperCase() : undefined;
			const difficulty =
				parsedDifficulty === 'EASY' || parsedDifficulty === 'MEDIUM' || parsedDifficulty === 'HARD'
					? parsedDifficulty
					: undefined;

			const filters: {
				topic?: string;
				count?: number;
				difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
			} = {};

			if (typeof topicRaw === 'string') {
				filters.topic = topicRaw;
			}
			if (typeof count === 'number' && Number.isFinite(count)) {
				filters.count = count;
			}
			if (difficulty) {
				filters.difficulty = difficulty;
			}

			const questions = await questionService.getAll(filters);
			res.status(200).json({ success: true, data: questions });
			return;
		}

		if (req.method === 'POST') {
			const result = createQuestionSchema.safeParse(req.body);
			if (!result.success) {
				res.status(400).json({ error: result.error.issues[0]?.message ?? 'Invalid request data' });
				return;
			}

			const question = await questionService.create(result.data);
			res.status(201).json({ success: true, data: question, message: 'Question created' });
			return;
		}

		res.status(405).json({ error: 'Method not allowed' });
	} catch (e) {
		const message = e instanceof Error ? e.message : 'Unknown error';
		res.status(500).json({ error: message });
	} finally {
		await prisma.$disconnect();
	}
}