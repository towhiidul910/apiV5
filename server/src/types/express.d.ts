import "express";
import { z } from "zod";

// Example: shape for validated data
export type Validated<T extends z.ZodTypeAny> = z.infer<T>;

declare global {
  namespace Express {
    interface Request {
      validated?: {
        body?: unknown;
        params?: unknown;
        query?: unknown;
      };
    }
  }
}
