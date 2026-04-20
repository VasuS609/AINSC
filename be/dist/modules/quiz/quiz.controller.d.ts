import type { Request, Response, NextFunction } from "express";
export declare const quizController: {
    getCatalog(_req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    submit(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    getQuiz(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
};
//# sourceMappingURL=quiz.controller.d.ts.map