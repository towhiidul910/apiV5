import { Request, Response } from "express";
import { prisma } from "../../../../prisma/prisma";
import { userQueryParamSchemaV1 } from "../../../lib/zodSchema/zod.schema.for.query";

// const take = 2
// const page = 1
// const sortBy = "id"
// const orderBy = "desc"

export const advanceGetV1Controller = async (req: Request, res: Response) => {
    const q = userQueryParamSchemaV1.parse(req.body)
    const users = await prisma.users.findMany({
        take: q.limit,
        skip: (q.page - 1) * q.limit,
        orderBy: {
            [q.sortBy]: q.order
        },

        include: {
            
            posts: true,
            address: {
            
                include: {
                    geo: true,
                }
            },
            company: true,          
        },

        where: {
            AND: [
                q.name ? {name: {contains: q.name, mode: 'insensitive'}} : {},
                q.username ? {username: {contains: q.username, mode: 'insensitive'}} : {},


                q.title ? {
                    posts: {
                        none: {
                            title: {
                                contains: q.title, mode: "insensitive"
                            }
                        }
                    }
                } : {}
            ]            
        }
    })
    res.json(users)
}







// inside include , -> // this way , im getting the geo inside the address, every thing else looks good
// inside where 
// name: {
            //     contains: "Leanne", mode: "insensitive"
            // },
            // posts: {
            //     some: {
            //         title: {
            //             contains: q.body, mode: "insensitive"
            //         }
            //     }
            // }









// export const advanceGetV1Controller = async (req: Request, res: Response) => {
//     const users = await prisma.users.findMany({
//         include: {
//             // this way , im getting the geo inside the address, every thing else looks good
//             posts: true,
//             address: true,
//             company: true,          
//         }
//     })
//     res.json(users)
// }