import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { URL } from 'node:url';
import { questionService } from './modules/question/questions.service.js';
import { questionRepo } from './modules/question/questions.repo.js';
import { quizService } from './modules/quiz/quiz.service.js';
import { submitQuizSchema } from './modules/quiz/quiz.schema.js';
import { createQuestionSchema } from './modules/question/questions.schema.js';
import { env } from './config/env.js';

function setCorsHeaders(req: IncomingMessage, res: ServerResponse) {
	res.setHeader('Access-Control-Allow-Origin', env.resolveCorsOrigin(req.headers.origin));
	res.setHeader('Vary', 'Origin');
	res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
	res.statusCode = statusCode;
	res.setHeader('Content-Type', 'application/json');
	res.end(JSON.stringify(payload));
}

function readBody(req: IncomingMessage): Promise<unknown> {
	return new Promise((resolve, reject) => {
		const chunks: Buffer[] = [];

		req.on('data', (chunk) => {
			chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
		});

		req.on('end', () => {
			const raw = Buffer.concat(chunks).toString('utf8').trim();
			if (!raw) {
				resolve({});
				return;
			}

			try {
				resolve(JSON.parse(raw));
			} catch (error) {
				reject(error);
			}
		});

		req.on('error', reject);
	});
}

function firstQueryValue(value: string | string[] | undefined): string | undefined {
	if (Array.isArray(value)) {
		return value[0];
	}

	return value;
}

async function handleQuestions(req: IncomingMessage, res: ServerResponse, url: URL) {
	if (req.method === 'GET') {
		const topic = url.searchParams.get('topic') ?? undefined;
		const countRaw = url.searchParams.get('count') ?? undefined;
		const difficultyRaw = url.searchParams.get('difficulty') ?? undefined;

		const count = countRaw ? Number.parseInt(countRaw, 10) : undefined;
		const parsedDifficulty = difficultyRaw?.toUpperCase();
		const difficulty =
			parsedDifficulty === 'EASY' || parsedDifficulty === 'MEDIUM' || parsedDifficulty === 'HARD'
				? parsedDifficulty
				: undefined;

		const filters: Parameters<typeof questionService.getAll>[0] = {};

		if (topic) {
			filters.topic = topic;
		}
		if (typeof count === 'number' && Number.isFinite(count)) {
			filters.count = count;
		}
		if (difficulty) {
			filters.difficulty = difficulty;
		}

		const questions = await questionService.getAll(filters);

		sendJson(res, 200, { success: true, data: questions });
		return;
	}

	if (req.method === 'POST') {
		const body = await readBody(req);
		const parsed = createQuestionSchema.safeParse(body);
		if (!parsed.success) {
			sendJson(res, 400, {
				success: false,
				error: {
					code: 'VALIDATION_ERROR',
					message: parsed.error.issues[0]?.message ?? 'Invalid request data',
				},
			});
			return;
		}

		const question = await questionRepo.create(parsed.data);
		sendJson(res, 201, { success: true, data: question, message: 'Question created' });
		return;
	}

	sendJson(res, 405, {
		success: false,
		error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed' },
	});
}

async function handleQuestionById(req: IncomingMessage, res: ServerResponse, id: string) {
	if (req.method !== 'GET') {
		sendJson(res, 405, {
			success: false,
			error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed' },
		});
		return;
	}

	if (!id) {
		sendJson(res, 400, {
			success: false,
			error: { code: 'BAD_REQUEST', message: 'Invalid ID' },
		});
		return;
	}

	const question = await questionService.getById(id);
	sendJson(res, 200, { success: true, data: question });
}

async function handleQuiz(req: IncomingMessage, res: ServerResponse, url: URL) {
	if (req.method === 'GET') {
		const quizzes = await quizService.getCatalog();
		sendJson(res, 200, { success: true, data: quizzes });
		return;
	}

	if (url.pathname === '/api/quiz/submit' && req.method === 'POST') {
		const body = await readBody(req);
		const parsed = submitQuizSchema.safeParse(body);
		if (!parsed.success) {
			sendJson(res, 400, {
				success: false,
				error: {
					code: 'VALIDATION_ERROR',
					message: parsed.error.issues[0]?.message ?? 'Invalid request data',
				},
			});
			return;
		}

		const result = await quizService.submit(parsed.data);
		sendJson(res, 200, { success: true, data: result, message: 'Quiz submitted' });
		return;
	}

	if (url.pathname.startsWith('/api/quiz/') && req.method === 'GET') {
		const slug = url.pathname.split('/').filter(Boolean).at(-1) ?? '';
		if (!slug) {
			sendJson(res, 400, {
				success: false,
				error: { code: 'BAD_REQUEST', message: 'Slug is required' },
			});
			return;
		}

		try {
			const quiz = await quizService.getQuiz(slug);
			sendJson(res, 200, { success: true, data: quiz });
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Unknown error';
			sendJson(res, 404, {
				success: false,
				error: { code: 'NOT_FOUND', message },
			});
		}
		return;
	}

	sendJson(res, 405, {
		success: false,
		error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed' },
	});
}

const port = env.port;

const server = createServer(async (req, res) => {
	setCorsHeaders(req, res);

	if (req.method === 'OPTIONS') {
		res.statusCode = 204;
		res.end();
		return;
	}

	try {
		const requestUrl = new URL(req.url ?? '/', `http://${req.headers.host ?? `localhost:${port}`}`);

		if (requestUrl.pathname === '/api/health') {
			sendJson(res, 200, { success: true, data: { status: 'ok' } });
			return;
		}

		if (requestUrl.pathname === '/api/questions') {
			await handleQuestions(req, res, requestUrl);
			return;
		}

		if (requestUrl.pathname.startsWith('/api/questions/')) {
			const id = requestUrl.pathname.split('/').filter(Boolean).at(-1) ?? '';
			await handleQuestionById(req, res, id);
			return;
		}

		if (requestUrl.pathname === '/api/quiz' || requestUrl.pathname === '/api/quiz/subjects' || requestUrl.pathname === '/api/quiz/submit' || requestUrl.pathname.startsWith('/api/quiz/')) {
			await handleQuiz(req, res, requestUrl);
			return;
		}

		sendJson(res, 404, {
			success: false,
			error: { code: 'NOT_FOUND', message: `Route ${req.method} ${requestUrl.pathname} not found` },
		});
	} catch (error) {
		const message = error instanceof Error ? error.message : 'Unknown error';
		sendJson(res, 500, {
			success: false,
			error: { code: 'INTERNAL_ERROR', message },
		});
	}
});

server.listen(port, () => {
	console.log(`Local API running on http://localhost:${port}`);
});