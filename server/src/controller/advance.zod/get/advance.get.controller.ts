import { Request, Response } from "express";
import { userQueryParamSchema } from "../../../lib/zodSchema/zod.schema.for.query";
import { prisma } from "../../../../prisma/prisma";

export const advanceSearchController = async (req: Request, res: Response) => {
  try {
    // Validate & transform query
    const q = userQueryParamSchema.parse(req.query);

    // Use the parsed query parameters
    const users = await prisma.user.findMany({
      take: q.limit,
      skip: (q.page - 1) * q.limit, 
      orderBy: { [q.sortBy]: q.order },

      where: { // why we did this , why not if else , what if we dont do ... , and why you used AND, OR
        ...(q.language ? { language: q.language } : {}),
        ...(q.minVersion ? { version: { gte: q.minVersion } } : {}),  // version => q.minVersion
        ...(q.maxVersion ? { version: { lte: q.maxVersion } } : {}),  // version =< q.maxVersion
        ...(q.search
          ? { name: { contains: q.search, mode: "insensitive" } }   // q.search by name
          : {}),
      },
    });
    res.json(users);
  console.log(users)

  } catch (err) {
    res.status(400).json({ error: "Invalid query params", details: err });
  }

};

