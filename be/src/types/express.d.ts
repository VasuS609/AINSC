// This file augments Express's types — no imports needed
declare namespace Express {
  interface Request {
    user?: {
      id: string;
      email: string;
    };
  }
}