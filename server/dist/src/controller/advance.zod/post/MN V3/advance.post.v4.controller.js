"use strict";
// we are gonna play with create here
Object.defineProperty(exports, "__esModule", { value: true });
exports.MNCreateControllerV2 = exports.MNCreateRoleControllerV1 = exports.MNDisconnectControllerV2 = exports.MNDisconnectControllerV1 = exports.MNCreateControllerV1 = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
// create user with and connect role in one go
const MNCreateControllerV1 = async (req, res) => {
    try {
        const { name, username, email, role } = req.body;
        const createUser = await prisma_1.prisma.users.create({
            data: {
                name: name,
                username: username,
                email: email,
                roles: {
                    connect: [...role.map((r) => ({ id: r }))],
                },
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "success", createUser });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNCreateControllerV1 = MNCreateControllerV1;
const MNDisconnectControllerV1 = async (req, res) => {
    try {
        const { userId, roleId } = req.body;
        const disconnectRole = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                roles: {
                    disconnect: roleId.map((id) => ({ id })),
                },
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "success", disconnectRole });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNDisconnectControllerV1 = MNDisconnectControllerV1;
const MNDisconnectControllerV2 = async (req, res) => {
    try {
        const { userId, roleId } = req.body;
        const disconnectRole = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                roles: {
                    disconnect: { id: roleId },
                },
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "success", disconnectRole });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNDisconnectControllerV2 = MNDisconnectControllerV2;
const MNCreateRoleControllerV1 = async (req, res) => {
    try {
        const { role } = req.body;
        const createRole = await prisma_1.prisma.role.create({
            data: {
                role: role,
            },
        });
        res.status(200).json({ message: "success", createRole });
    }
    catch (error) { }
};
exports.MNCreateRoleControllerV1 = MNCreateRoleControllerV1;
// connect or create
const MNCreateControllerV2 = async (req, res) => {
    try {
        const { name, username, roles, email } = req.body;
        const createUser = await prisma_1.prisma.users.create({
            data: {
                name,
                username,
                email,
                roles: {
                    connectOrCreate: roles.map((role) => ({
                        where: { role: role.role }, // why is 0 if the body dont have id
                        create: { role: role.role },
                    })),
                },
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "success", createUser });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong" });
    }
};
exports.MNCreateControllerV2 = MNCreateControllerV2;
