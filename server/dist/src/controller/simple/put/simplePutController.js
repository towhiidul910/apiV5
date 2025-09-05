"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplePutUserController = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const simplePutUserController = async (req, res) => {
    try {
        const { fakeId } = req.params;
        const { name, language, bio, version } = req.body;
        // Validate incoming data (basic version, you can later use Zod)
        if (!name || !language || !bio || !version) {
            return res
                .status(400)
                .json({ success: false, message: "Missing required fields" });
        }
        // Chick if user exists
        const existingUser = await prisma.user.findUnique({ where: { fakeId } });
        if (!existingUser) {
            return res
                .status(404)
                .json({ success: false, message: "user not found" });
        }
        // update user
        const updateUser = await prisma.user.update({
            where: { fakeId },
            data: { name, language, bio, version },
        });
        return res.status(200).json(updateUser);
    }
    catch (error) {
        console.error("PUT error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.simplePutUserController = simplePutUserController;
