"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserController = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const deleteUserController = async (req, res) => {
    try {
        const { fakeId } = req.params;
        // check if user exists
        const userExist = await prisma.user.findUnique({
            where: { fakeId },
        });
        if (!userExist) {
            return res.status(404).json({ error: "User does not exist" });
        }
        await prisma.user.delete({
            where: { fakeId },
        });
        return res
            .status(200)
            .json({ success: true, message: "User deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting user:", error);
        return res
            .status(500)
            .json({ success: false, error: "Internal Server Error" });
    }
};
exports.deleteUserController = deleteUserController;
