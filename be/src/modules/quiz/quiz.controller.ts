import { Request, Response, NextFunction } from "express";
import { quizService } from "./quiz.service.js";
import { ok } from "../../utils/http.js";

export const quizController = {
  async submit(req: Request, res: Response, next: NextFunction) {
    try {
      // req.user will be set by auth middleware later
      const userId = req.user?.id;
      const result = await quizService.submit(req.body, userId);
      ok(res, result, "Quiz submitted");
    } catch (err) {
      next(err);
    }
  },
};