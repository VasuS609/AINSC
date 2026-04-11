//catches any error occuring throughout the codebase to a clean format of JSON, without this either crase or html error page

import type {Request, Response, NextFunction, ErrorRequestHandler} from "express";

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  if(err instanceof Error){
    return res.status(500).json({
      success: false,
      error:{
        code:"INTERNAL_ERROR",
        message: err.message,
      },
    });
  }

  return res.status(500).json({
    success:false,
    error:{ code: "UNKNOWN_ERROR", message:"Something went Wrong"}
  })
}