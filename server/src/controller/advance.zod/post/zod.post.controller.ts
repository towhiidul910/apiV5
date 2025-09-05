import { Prisma, PrismaClient } from "@prisma/client";
// import { createUserSchema } from '../validators/userSchema';

import type { Request, Response } from "express"; // If using Express
import { createUserSchema } from "../../../lib/zodSchema/zodSchema";

const prisma = new PrismaClient();

export const createUser = async (req: Request, res: Response) => {
  const parsed = createUserSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }
  try {
    const data = parsed.data;

    const newUser = await prisma.user.create({
      data,
    });

    return res.status(201).json(newUser);
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      const field = Array.isArray(err.meta?.target)
        ? err.meta.target.join(", ")
        : err.meta?.target;

      return res.status(409).json({
        error: {
          message: `The field "${field}" must be unique`,
        },
      });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
