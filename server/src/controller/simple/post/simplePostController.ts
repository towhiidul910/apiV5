import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, language, fakeId, bio, version } = req.body;
    const newUser = await prisma.user.create({
      data: {
        name,
        language,
        fakeId,
        bio,
        version: parseFloat(version),
      },
    });
    res.status(201).json({ success: true, data: newUser });
  } catch (error) {
    console.log("error creating users:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};
