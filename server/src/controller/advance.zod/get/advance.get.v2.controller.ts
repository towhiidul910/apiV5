import { Request, Response } from "express";
import { prisma } from "../../../../prisma/prisma";

// Imagine query params
const page = 2;
const limit = 5;
const sortBy = "createdAt"; // or name/language/etc
const order = "desc";
const language = "";
const search = ""; // user typed "ade" in a search bar
const minVersion = 1;
const active = false; // whether to include advances or not

export const getAdvancesV2 = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findMany({
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { [sortBy]: order },
      // include: { advances: false },

      where: {


        
        AND: [
          language ? { language } : {},
          minVersion ? { version: { gte: minVersion } } : {},
          // active ? {active} : {}, // this isn't gonna wark because it's not in prisma schema
      

          search ? {
            OR: [
                {name: {contains: search, mode: 'insensitive'}},
                {bio: {contains: search, mode: 'insensitive'}},
                
            ]
          } : {},
        ],



      },





    });

    console.log(user);
    return res.status(200).json(user);
  } catch (error) {console.error(error)}
};


