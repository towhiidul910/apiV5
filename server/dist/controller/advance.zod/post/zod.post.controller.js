"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const client_1 = require("@prisma/client");
const zodSchema_1 = require("../../../lib/zodSchema/zodSchema");
const prisma = new client_1.PrismaClient();
const createUser = async (req, res) => {
    const parsed = zodSchema_1.createUserSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            message: "Validation failed",
            errors: parsed.error.flatten().fieldErrors,
        });
    }
    try {
        const data = parsed.data;
        const newUser = await prisma.user.create({
            data,
        });
        return res.status(201).json(newUser);
    }
    catch (err) {
        if (err instanceof client_1.Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002") {
            const field = Array.isArray(err.meta?.target)
                ? err.meta.target.join(", ")
                : err.meta?.target;
            return res.status(409).json({
                error: {
                    message: `The field "${field}" must be unique`,
                },
            });
        }
        console.error(err);
        return res.status(500).json({ message: "Something went wrong" });
    }
};
exports.createUser = createUser;
