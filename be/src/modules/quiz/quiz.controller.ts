import type { Request, Response, NextFunction } from "express";
import { quizService } from "./quiz.service.js";
import { ok } from "../../utils/server.js";

export const quizController = {
  async submit(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await quizService.submit(req.body);
      return ok(res, result, "Quiz submitted");
    } catch (err) {
      return next(err);
    }
  },
};