import { PrismaClient } from "@prisma/client";

import { Request, Response } from "express";

const prisma = new PrismaClient();

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findMany({
      select: {
        name: true,
        language: true,
        bio: true,
        fakeId: true,
        version: true
        // 🚫 id: false  <-- Prisma doesn't allow `false`, just leave it out
      },
    });
    res.json(user);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
