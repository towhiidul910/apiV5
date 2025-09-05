import { Prisma } from "@prisma/client";
import { prisma } from "../../../../prisma/prisma";
import { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const newUser = await prisma.user.create({ data });

    return res.status(201).json(newUser);
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      const field = Array.isArray(err.meta?.target)
        ? err.meta?.target.join(",")
        : err.meta?.target;

      return res.status(409).json({
        error: {
          message: `The field "${field}" must be unique`,
        },
      });
    }
    return res.status(500).json({ message: "Something went wrong" });
  }
};
