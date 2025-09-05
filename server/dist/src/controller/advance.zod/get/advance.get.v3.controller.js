"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.advanceGetV3Controller = void 0;
const prisma_1 = require("../../../../prisma/prisma");
const advanceGetV3Controller = async (req, res) => {
    try {
        const id = req.body.id;
        const user = await prisma_1.prisma.users.findMany({
            where: { id: id },
            include: { address: {
                    include: {
                        geo: true
                    }
                }, posts: {
                    include: {
                        comments: true
                    }
                },
                userGroups: {
                    include: {
                        group: true
                    }
                }
            }, // include related advances
        });
        res.status(200).json(user);
    }
    catch (error) {
        console.error(error);
    }
};
exports.advanceGetV3Controller = advanceGetV3Controller;
