"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restoreUsers = exports.deleteUserV6 = exports.deleteUserV5 = exports.deleteUserV4 = exports.deleteUserV3 = exports.deleteUserV2 = exports.deleteUser = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
const deleteUser = async (req, res) => {
    try {
        const { userId } = req.body;
        const deleteUser = await prisma_1.prisma.users.delete({
            where: { id: userId },
        });
        const user = await prisma_1.prisma.users.findMany({
            //   where: { id: userId },
            include: {
                posts: {
                    include: { comments: true },
                },
            },
        });
        res
            .status(200)
            .json({ message: "User deleted successfully", user, deleteUser });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUser = deleteUser;
// it delete the user and also the the company which is related to the user even if the userId is optional in the company schema
const deleteUserV2 = async (req, res) => {
    try {
        const userId = Number(req.body.userId);
        await prisma_1.prisma.company.deleteMany({
            where: {
                userId,
            },
        });
        const deleteUser = await prisma_1.prisma.users.delete({
            where: { id: userId },
        });
        const user = await prisma_1.prisma.users.findMany({
            //   where: { id: userId },
            include: {
                posts: {
                    include: { comments: true },
                },
            },
        });
        res
            .status(200)
            .json({ message: "User deleted successfully", user, deleteUser });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUserV2 = deleteUserV2;
// delete the user that contain particular text in there specified field
const deleteUserV3 = async (req, res) => {
    try {
        const { text } = req.body;
        await prisma_1.prisma.users.deleteMany({
            where: {
                email: { contains: text },
            },
        });
        const users = await prisma_1.prisma.users.findMany();
        res.status(200).json({ message: "Users deleted successfully", users });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUserV3 = deleteUserV3;
// delete the isActive field from the user schema and set it to false instead of deleting the user
const deleteUserV4 = async (req, res) => {
    try {
        const { isActive } = req.body;
        await prisma_1.prisma.users.deleteMany({
            where: {
                isActive: {
                    equals: isActive,
                },
            },
        });
        const users = await prisma_1.prisma.users.findMany();
        res.status(200).json({ message: "Users deleted successfully", users });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUserV4 = deleteUserV4;
// delete after 30 days of inactivity
const deleteUserV5 = async (req, res) => {
    try {
        const { userId } = req.body;
        await prisma_1.prisma.users.update({
            where: { id: userId },
            data: { deleted: true, deleteAt: new Date() }, // tell that user is deleted true and set the deleteAt to current date
        });
        await prisma_1.prisma.users.deleteMany({
            where: {
                deleted: true,
                deleteAt: {
                    lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days before current date
                },
            },
        });
        // delete the deleted: true user after 30 seconds for testing purpose
        // await prisma.users.deleteMany({
        //   where: {
        //     deleted: true,
        //     deleteAt: {
        //       lt: new Date(Date.now() - 30 * 1000), // 30 days before current date
        //     },
        //   },
        // });
        const users = await prisma_1.prisma.users.findMany();
        res.status(200).json({ message: "Users deleted successfully", users });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUserV5 = deleteUserV5;
// delete after 30 days of inactivity
const deleteUserV6 = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!Array.isArray(userId) || userId.length === 0) {
            return res.status(400).json({ message: "userId must be a non-empty array" });
        }
        await prisma_1.prisma.users.updateMany({
            where: { id: { in: userId } },
            data: { deleted: true, deleteAt: new Date() }, // tell that user is deleted true and set the deleteAt to current date
        });
        const users = await prisma_1.prisma.users.findMany({
            where: {
                deleted: false
            }
        });
        res.status(200).json({ message: "Users deleted successfully", users });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUserV6 = deleteUserV6;
const restoreUsers = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!Array.isArray(userId) || userId.length === 0) {
            return res.status(400).json({ message: "userId must be a non-empty array" });
        }
        await prisma_1.prisma.users.updateMany({
            where: { id: { in: userId } },
            data: {
                deleted: false,
                deleteAt: null,
            }
        });
        const users = await prisma_1.prisma.users.findMany({
            where: {
                deleted: false
            }
        });
        res.status(200).json({ message: "Users dont deleted successfully", users });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.restoreUsers = restoreUsers;
// delete if the deleteAt is less then "new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)" this , it suppose to be in the Cron job https://chatgpt.com/s/t_68b3c4fa9c0c81918b2bcf98274eb66c
// await prisma.users.deleteMany({
//   where: {
//     deleted: true,
//     deleteAt: {
//       lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days before current date
//     },
//   },
// });
// delete the deleted: true user after 30 seconds for testing purpose, this suppose to be in Cron job
// await prisma.users.deleteMany({
//   where: {
//     deleted: true,
//     deleteAt: {
//       lt: new Date(Date.now() - 30 * 1000), // 30 s before current date
//     },
//   },
// });
