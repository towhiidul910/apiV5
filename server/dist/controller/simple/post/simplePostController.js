"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createUser = async (req, res) => {
    try {
        const { name, language, fakeId, bio, version } = req.body;
        const newUser = await prisma.user.create({
            data: {
                name,
                language,
                fakeId,
                bio,
                version: parseFloat(version),
            },
        });
        res.status(201).json({ success: true, data: newUser });
    }
    catch (error) {
        console.log("error creating users:", error);
        res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};
exports.createUser = createUser;
