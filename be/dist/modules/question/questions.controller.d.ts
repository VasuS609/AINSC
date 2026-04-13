import type { Request, Response, NextFunction } from "express";
export declare const questionController: {
    getAll(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    getById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    create(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
};
//# sourceMappingURL=questions.controller.d.ts.map