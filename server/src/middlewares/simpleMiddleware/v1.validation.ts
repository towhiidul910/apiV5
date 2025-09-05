import { Request, Response, NextFunction } from "express";
import { ZodError, ZodTypeAny } from "zod";

// export function v1validate(req: Request, res: Response, next: NextFunction) {
//     console.log("Middleware ran!");

//     next();
// }

type ValidationTarget = "body" | "params" | "query";
export const v1validate =
  <T extends ZodTypeAny>(schema: T, target: ValidationTarget = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      // req.body = schema.parse(req.body);
      const parsed = schema.parse(req[target]);
      (req as any)[target] = parsed; // override with validate type
      next();
    } catch (err) {
      res.status(400).json({ message: "Validation failed" });
    }
  };

export type ValidatedRequest<
  TBody = unknown,
  TParams = unknown,
  TQuery = unknown
> = Request<TParams, any, TBody, TQuery>;

export const v2validate =
  <T extends ZodTypeAny>(schema: T, target: ValidationTarget = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[target]);
      (req as any)[target] = parsed; // override with validate type
      next();
    } catch (err) {
        if (err instanceof ZodError) {
          return res.status(400).json({
            error: {
              type: "Validation Error", //  ✅ client-friendly
              issues: err.issues,
              formatted: err.format(),
            },
          });
        }
      // res.status(400).json({ message: "Validation failed" });
    }
  };
