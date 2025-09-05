"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.advancePostV3Controller = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
const advancePostV3Controller = async (req, res) => {
    try {
        const q = req.body;
        const user = await prisma_1.prisma.users.findUnique({
            include: { posts: true, address: true },
            where: { id: q.Fid },
        });
        if (!user) {
            throw new Error("User not found");
        }
        const post = await prisma_1.prisma.post.create({
            data: {
                userId: user?.id,
                id: q.id,
                title: q.title,
                body: q.body,
            },
        });
        res.status(201).json({ post, user, message: "Post created successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.advancePostV3Controller = advancePostV3Controller;
