import { NextFunction, Request, Response } from "express";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  req.on("finish", () => {
    console.info(`${req.method} ${req.originalUrl} ${res.statusCode}`);
  });
  next();
};
