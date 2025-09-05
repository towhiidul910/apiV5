"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplePatchControllerV1 = void 0;
const prisma_1 = require("../../../../prisma/prisma");
const simplePatchControllerV1 = async (req, res) => {
    try {
        const { fakeId } = req.params;
        const data = req.body;
        const updateUser = await prisma_1.prisma.user.update({
            where: { fakeId },
            data,
        });
        const { id, ...publicUser } = updateUser;
        res.status(200).json({ message: "success", publicUser });
    }
    catch (error) {
        console.error(error);
        res
            .status(500)
            .json({ message: "Failed to update user", error: error.message });
    }
};
exports.simplePatchControllerV1 = simplePatchControllerV1;
