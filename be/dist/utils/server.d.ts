import type { Response } from "express";
export declare function ok(res: Response, data: unknown, message?: string, status?: number): Response<any, Record<string, any>>;
export declare function fail(res: Response, status: number, message: string, code?: string): Response<any, Record<string, any>>;
//# sourceMappingURL=server.d.ts.map