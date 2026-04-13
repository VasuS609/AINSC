import type { Request, Response, NextFunction } from "express";
import { questionService } from "./questions.service.js";
import { createQuestionSchema } from "./questions.schema.js";
import { ok, fail } from "../../utils/server.js";

export const questionController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const countRaw = Array.isArray(req.query.count) ? req.query.count[0] : req.query.count;
      const topicRaw = Array.isArray(req.query.topic) ? req.query.topic[0] : req.query.topic;
      const difficultyRaw = Array.isArray(req.query.difficulty) ? req.query.difficulty[0] : req.query.difficulty;

      const count = typeof countRaw === "string" ? Number.parseInt(countRaw, 10) : undefined;
      const parsedDifficulty = typeof difficultyRaw === "string" ? difficultyRaw.toUpperCase() : undefined;
      const difficulty = parsedDifficulty === "EASY" || parsedDifficulty === "MEDIUM" || parsedDifficulty === "HARD"
        ? parsedDifficulty
        : undefined;

      const questions = await questionService.getAll({
        topic: typeof topicRaw === "string" ? topicRaw : undefined,
        count: Number.isFinite(count) ? count : undefined,
        difficulty,
      });
      return ok(res, questions);
    } catch (e) {
      return next(e);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      let id = req.params.id;

      if (Array.isArray(id)) {
        id = id[0];
      }

      if (!id) {
        return fail(res, 400, "Invalid ID");
      }

      const question = await questionService.getById(id);

      if (!question) {
        return fail(res, 404, "Question not found");
      }

      return ok(res, question);
    } catch (e) {
      return next(e);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = createQuestionSchema.parse(req.body);
      const question = await questionService.create(validated);

      return ok(res, question, "Question created", 201);
    } catch (e) {
      return next(e);
    }
  }
};