"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.advanceGetV1Controller = void 0;
const prisma_1 = require("../../../../prisma/prisma");
const zod_schema_for_query_1 = require("../../../lib/zodSchema/zod.schema.for.query");
// const take = 2
// const page = 1
// const sortBy = "id"
// const orderBy = "desc"
const advanceGetV1Controller = async (req, res) => {
    const q = zod_schema_for_query_1.userQueryParamSchemaV1.parse(req.body);
    const users = await prisma_1.prisma.users.findMany({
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
                q.name ? { name: { contains: q.name, mode: 'insensitive' } } : {},
                q.username ? { username: { contains: q.username, mode: 'insensitive' } } : {},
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
    });
    res.json(users);
};
exports.advanceGetV1Controller = advanceGetV1Controller;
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
