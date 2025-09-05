import { Request, Response } from "express";
import { prisma } from "../../../../prisma/prisma";

export const simplePatchControllerV2 = async (req: Request, res: Response) => {
  try {
    const { fakeId } = req.params;
    const data = req.body;

    const updateUser = await prisma.user.update({
      where: { fakeId },
      data,
      select: {
        name: true,
        language: true,
        fakeId: true,
        bio: true,
        // version: true,
        createdAt: true,
        // id: false // automatically
      }
    });
    // const {id, ...publicUser} = updateUser;
    res.status(200).json({message: "success", updateUser})
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Failed to update user", error: error.message });
  }
};


// updateUser: updateUser → key updateUser, value updateUser variable

// { updateUser } → JS automatically sets the key to the variable name

// // Old style
// res.status(200).json({ message: "success", updateUser: updateUser });

// // Shorthand
// res.status(200).json({ message: "success", updateUser });