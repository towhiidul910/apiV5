import { Request, Response } from "express";
import { prisma } from "../../../../prisma/prisma";

export const simplePatchControllerV1 = async (req: Request, res: Response) => {
  try {
    const { fakeId } = req.params;
    const data = req.body;

    const updateUser = await prisma.user.update({
      where: { fakeId },
      data,
    });
    const {id, ...publicUser} = updateUser;
    res.status(200).json({message: "success", publicUser})
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Failed to update user", error: error.message });
  }
};
