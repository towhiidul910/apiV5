// import { NextFunction, Request, Response } from "express";
// import { prisma } from "../../../../prisma/prisma";
// import {
//   UserBodyOptionalInputType,
//   UserParamsInput,
// } from "../../../lib/zodSchema/zod.schema.for.patch.5";
// import { handleError } from "../../../utils/handleError.v5";
// import { ValidatedRequest } from "../../../types/another"; 
// // import { ValidatedRequest } from "../../../types/express";

// export async function createUserV501(
//   req: ValidatedRequest<UserBodyOptionalInputType, UserParamsInput>,
//   // req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   try {
//     const { fakeId } = req.validated.params 
//     const data = req.validated.body
//     const user = await prisma.user.update({
//       where: { fakeId },
//       data,
//     });

//     res.status(200).json(user);
//   } catch (err) {
//     handleError(err, req, res, next);
//   }
// }

import { Response, NextFunction } from "express";
import { ValidatedRequest } from "../../../types/another"; 
import { prisma } from "../../../../prisma/prisma"; 

export async function createUserV501(req: ValidatedRequest<{
  name?: string; language?: string; bio?: string; version?: number
}, {
  fakeId: string
}>, 
  res: Response,
  next: NextFunction
) {
  try {
    const { fakeId } = req.validated.params;
    const data = req.validated.body;

    const user = await prisma.user.update({
      where: { fakeId },
      data,
    });

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}
