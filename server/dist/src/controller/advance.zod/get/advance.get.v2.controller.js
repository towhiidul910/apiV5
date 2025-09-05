"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAdvancesV2 = void 0;
const prisma_1 = require("../../../../prisma/prisma");
// Imagine query params
const page = 2;
const limit = 5;
const sortBy = "createdAt"; // or name/language/etc
const order = "desc";
const language = "";
const search = ""; // user typed "ade" in a search bar
const minVersion = 1;
const active = false; // whether to include advances or not
const getAdvancesV2 = async (req, res) => {
    try {
        const user = await prisma_1.prisma.user.findMany({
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
                            { name: { contains: search, mode: 'insensitive' } },
                            { bio: { contains: search, mode: 'insensitive' } },
                        ]
                    } : {},
                ],
            },
        });
        console.log(user);
        return res.status(200).json(user);
    }
    catch (error) {
        console.error(error);
    }
};
exports.getAdvancesV2 = getAdvancesV2;
