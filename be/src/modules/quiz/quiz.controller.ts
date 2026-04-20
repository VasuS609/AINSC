import type { Request, Response, NextFunction } from "express";
import { quizService } from "./quiz.service.js";
import { ok, fail } from "../../utils/server.js";

type Params = {
  slug: string;
};

export const quizController = {
  async getCatalog(_req: Request, res: Response, next: NextFunction) {
    try {
      const quizzes = await quizService.getCatalog();
      return ok(res, quizzes);
    } catch (err) {
      return next(err);
    }
  },

  async submit(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await quizService.submit(req.body);
      return ok(res, result, "Quiz submitted");
    } catch (err) {
      return next(err);
    }
  },

  async getQuiz(req: Request, res: Response, next: NextFunction) {
    try {
      const { slug } = req.params as Params;
      if (!slug) {
        return fail(res, 400, "Slug is required");
      }

      const quiz = await quizService.getQuiz(slug);
      return ok(res, quiz);
    } catch (err) {
      if (err instanceof Error && err.message === "Quiz not found") {
        return fail(res, 404, err.message);
      }

      return next(err);
    }
  },

};