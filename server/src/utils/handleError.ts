// probably for 5th post

import { Prisma } from "@prisma/client";
import { Response } from "express";

export function handleError(res: Response, error: unknown) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // here we are matching if the error happened for duplication
    if (error.code === "P2002") {
      const rawTarget = error.meta?.target;
      const field = Array.isArray(rawTarget) ? rawTarget[0] : rawTarget

      return res.status(400).json({
        error: {
          field,
          message: `The field "${
            Array.isArray(field) ? field.join(", ") : field
          }" must be unique`,
        },
      });
    }
  }

  return res.status(500).json({
    error: error instanceof Error ? error.message : "unknown error",
  });
}
