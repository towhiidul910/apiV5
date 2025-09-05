import { group } from "console";
import { prisma } from "../../../../prisma/prisma";
import { Request, Response } from "express";

export const advanceGetV3Controller  = async (req: Request, res: Response) => {
    try {
        const id = req.body.id;

        const user = await prisma.users.findMany({
            where: { id: id },
            include: { address: {
                include: {
                    geo: true
                }
            }, posts: {
                include: {
                    comments: true
                }
            } ,
            userGroups: {
                include: {
                    group: true
                }
            }
        
        
        }, // include related advances
        });
        res.status(200).json(user); 
    } catch (error) {
        console.error(error);
    }
}