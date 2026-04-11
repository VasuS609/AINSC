//every controller will use this -> instead of writing res.json manually -> consitent behavious, fe will get same structure throughout

import type { Response } from "express";

export function ok(res: Response, data: unknown, message:"Success"){
  return res
  .status(200)
  .json({
    success: true,data, message
  });
}

export function fail(res: Response, status:number, message: string, code?: string){
  return res.status(status).json({
    success: false,
    error:{ code: code?? "ERROR", message},
  });
}