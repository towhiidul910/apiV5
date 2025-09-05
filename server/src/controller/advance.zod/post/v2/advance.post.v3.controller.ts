import { Request, Response } from "express";
import { prisma } from "../../../../../prisma/prisma";

export const advancePostV3Controller = async (req: Request, res: Response) => {
  try {
    const q = req.body;

    const user = await prisma.users.findUnique({
      include: { posts: true, address: true },
      where: { id: q.Fid },
    });
    if (!user) {
      throw new Error("User not found");
    }
    const post = await prisma.post.create({
      data: {
        userId: user?.id,
        id: q.id,
        title: q.title,
        body: q.body,
      },
    });
    res.status(201).json({ post, user, message: "Post created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};
