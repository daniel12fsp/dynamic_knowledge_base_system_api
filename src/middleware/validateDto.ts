import { Request, Response, NextFunction } from "express";
import { plainToInstance } from "class-transformer";
import { validate, ValidationError } from "class-validator";

interface TypedRequest<T> extends Request {
  body: T;
}

export function validateDTO<T extends object>(dtoClass: new () => T) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dtoInstance = plainToInstance(dtoClass, req.body) as T;
      const errors: ValidationError[] = await validate(dtoInstance);

      if (errors.length > 0) {
        const errorMessages = errors
          .map((error) => Object.values(error.constraints || {}))
          .flat();
        return res.status(400).json({ errors: errorMessages });
      }

      (req as TypedRequest<T>).body = dtoInstance;
      next();
    } catch (error) {
      next(error);
    }
  };
}
