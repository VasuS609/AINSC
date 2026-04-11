import type { Request, Response, NextFunction } from "express";

// TODO: Replace with real Supabase JWT verification later
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  // For now, skip auth during development
  // Later: verify Supabase JWT from cookie/Authorization header
  next();
}