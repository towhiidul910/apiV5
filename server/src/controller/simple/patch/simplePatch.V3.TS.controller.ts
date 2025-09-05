import { Request, Response } from "express";
import { prisma } from "../../../../prisma/prisma";
import { handleError } from "../../../utils/handleError.v5";
import { ValidatedRequest } from "../../../middlewares/simpleMiddleware/v1.validation";
import { UserBodyOptionalInputType, UserParams } from "../../../lib/zodSchema/zod.schema.for.patch.5";

// types
// type UpdateUserBody = {
//   name?: string;
//   language?: string;
//   bio?: string;
//   version?: number;
// };

type PublicUser = {
  name: string;
  language: string;
  fakeId: string;
  bio: string;
  version: number;
  createdAt: Date;
};

export const simplePatchControllerV3 = async (
  // req: Request<{ fakeId: string }, any, UpdateUserBody>,
  req: ValidatedRequest<UserBodyOptionalInputType, UserParams>,
  res: Response
) => {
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
        version: true,
        createdAt: true,
        // id: false // automatically
      },
    });
    // const {id, ...publicUser} = updateUser;
    res.status(200).json({ message: "success", updateUser: updateUser as PublicUser });
  } catch (error: any) {
    console.error(error);
    handleError(error, req, res)
  //   res
  //     .status(500)
  //     .json({ message: "Failed to update user", error: error.message });
  // }
};
}
// updateUser: updateUser → key updateUser, value updateUser variable

// { updateUser } → JS automatically sets the key to the variable name

// // Old style
// res.status(200).json({ message: "success", updateUser: updateUser });

// // Shorthand
// res.status(200).json({ message: "success", updateUser });
