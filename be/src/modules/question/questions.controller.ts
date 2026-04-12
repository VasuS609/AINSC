//only work is to read req, provide res, no db call/ no business call

import type { Request, Response, NextFunction } from "express";
import { questionService } from "./questions.service.js";
import { ok, fail } from "../../utils/server.js";

export const questionController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const questions = await questionService.getAll();
      return ok(res, questions);
    } catch (e) {
      return next(e);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const questions = await questionService.create(req.body);
      return ok(res, questions, "Question created", 201);
    } catch (e) {
      return next(e);
    }
  }
};