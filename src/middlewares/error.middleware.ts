import { NextFunction, Request, Response } from "express";

export function errorMiddleware(err: unknown, req: Request, res: Response, next: NextFunction) {
  const anyErr = err as any;
  const statusCode = typeof anyErr?.statusCode === "number" ? anyErr.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    error: {
      message: statusCode === 500 ? "Internal server error." : String(anyErr?.message ?? "Unknown error."),
      statusCode
    }
  });
}
