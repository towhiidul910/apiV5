"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const client_1 = require("@prisma/client");
const prisma_1 = require("../../../../prisma/prisma");
const createUser = async (req, res) => {
    try {
        const data = req.body;
        const newUser = await prisma_1.prisma.user.create({ data });
        return res.status(201).json(newUser);
    }
    catch (err) {
        if (err instanceof client_1.Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002") {
            const field = Array.isArray(err.meta?.target)
                ? err.meta?.target.join(",")
                : err.meta?.target;
            return res.status(409).json({
                error: {
                    message: `The field "${field}" must be unique`,
                },
            });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
exports.createUser = createUser;
