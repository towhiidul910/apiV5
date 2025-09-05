"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplePatchControllerV2 = void 0;
const prisma_1 = require("../../../../prisma/prisma");
const simplePatchControllerV2 = async (req, res) => {
    try {
        const { fakeId } = req.params;
        const data = req.body;
        const updateUser = await prisma_1.prisma.user.update({
            where: { fakeId },
            data,
            select: {
                name: true,
                language: true,
                fakeId: true,
                bio: true,
                // version: true,
                createdAt: true,
                // id: false // automatically
            }
        });
        // const {id, ...publicUser} = updateUser;
        res.status(200).json({ message: "success", updateUser });
    }
    catch (error) {
        console.error(error);
        res
            .status(500)
            .json({ message: "Failed to update user", error: error.message });
    }
};
exports.simplePatchControllerV2 = simplePatchControllerV2;
// updateUser: updateUser → key updateUser, value updateUser variable
// { updateUser } → JS automatically sets the key to the variable name
// // Old style
// res.status(200).json({ message: "success", updateUser: updateUser });
// // Shorthand
// res.status(200).json({ message: "success", updateUser });
