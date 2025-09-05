import { Request, Response, NextFunction } from "express";
import z, { ZodTypeAny } from "zod";

export type ValidatedRequest<T extends ZodTypeAny> = Request & {
  validated: z.infer<T>;
};

// generic validation middleware
export const validate =
  <T extends ZodTypeAny>(schema: T) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });

     (res as any).body = parsed
      next();
    } catch (err: any) {
      return res.status(400).json({
        error: "ValidationError",
        details: err.errors,
      });
    }
  };