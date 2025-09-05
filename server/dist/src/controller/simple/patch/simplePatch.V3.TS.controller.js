"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplePatchControllerV3 = void 0;
const prisma_1 = require("../../../../prisma/prisma");
const handleError_v5_1 = require("../../../utils/handleError.v5");
const simplePatchControllerV3 = async (
// req: Request<{ fakeId: string }, any, UpdateUserBody>,
req, res) => {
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
                version: true,
                createdAt: true,
                // id: false // automatically
            },
        });
        // const {id, ...publicUser} = updateUser;
        res.status(200).json({ message: "success", updateUser: updateUser });
    }
    catch (error) {
        console.error(error);
        (0, handleError_v5_1.handleError)(error, req, res);
        //   res
        //     .status(500)
        //     .json({ message: "Failed to update user", error: error.message });
        // }
    }
    ;
};
exports.simplePatchControllerV3 = simplePatchControllerV3;
// updateUser: updateUser → key updateUser, value updateUser variable
// { updateUser } → JS automatically sets the key to the variable name
// // Old style
// res.status(200).json({ message: "success", updateUser: updateUser });
// // Shorthand
// res.status(200).json({ message: "success", updateUser });
