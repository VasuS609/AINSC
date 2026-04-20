import type { Request, Response, NextFunction } from "express";
import { quizService } from "./quiz.service.js";
import { ok } from "../../utils/server.js";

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


async getQuiz(req: Request, res: Response) {
  try {
    const { slug } = req.params as Params;
    if(!slug) {
      return res.status(400).json({ error: "Slug is required" });
    }
    const quiz = await quizService.getQuiz(slug);
    res.json(quiz);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

};