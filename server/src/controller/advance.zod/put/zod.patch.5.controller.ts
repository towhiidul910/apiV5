import { Request, Response } from "express";
import { handleError } from "../../../utils/handleError";
import { promise } from "zod";
import { prisma } from "../../../../prisma/prisma";
import {
  UserBodyOptionalInputType,
  UserParams,
  UserParamsInput,
} from "../../../lib/zodSchema/zod.schema.for.patch.5";

export async function createUser(
  req: Request<{ fakeId: UserParamsInput }, {}, UserBodyOptionalInputType>,
  res: Response
) {
  // not {fakeId: UserParamsInput} because {fakeId: UserParamsInput} = {fakeId: {fakeId: string}} , but we need {fakeId: string} which is UserParamsInput, hover over it and you'll see
  try {
    // const {fakeId, ...data} = req.body;
    const { fakeId } = req.params as any;
    const data = req.body as UserBodyOptionalInputType;
    const user = await prisma.user.update({
      where: { fakeId },
      data,
    });

    res.status(200).json(user);
  } catch (error) {
    handleError(res, error);
  }
}
