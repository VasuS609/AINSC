import type { Request, Response, NextFunction } from "express";
import { quizService } from "./quiz.service.js";
import { ok } from "../../utils/server.js";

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
};