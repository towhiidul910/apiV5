"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUser = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getUser = async (req, res) => {
    try {
        const user = await prisma.user.findMany({
            select: {
                name: true,
                language: true,
                bio: true,
                fakeId: true,
                version: true
                // 🚫 id: false  <-- Prisma doesn't allow `false`, just leave it out
            },
        });
        res.json(user);
    }
    catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
exports.getUser = getUser;
