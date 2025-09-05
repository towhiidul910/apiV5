"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceGroupForUserWithUpsertControllerV17 = exports.replaceGroupForUserControllerV16 = exports.replaceRoleForUserControllerV14 = exports.disconnectUsersFromGroupsControllerV13 = exports.disconnectUsersFromGroupsControllerV12 = exports.disconnectUsersFromGroupsControllerV11 = exports.disconnectUsersFromRoleControllerV10 = exports.disconnectUserFromRoleV9 = exports.disconnectRoleFromUserV8 = exports.connectUsersToGroupsControllerV7 = exports.connectUsersToGroupsControllerV6 = exports.connectUsersToGroupsControllerV4 = exports.connectGroupsToUserControllerV3 = exports.connectUserToRoleControllerV2 = exports.connectRoleToUserControllerV1 = exports.EditGroupJointPropertiesControllerV3 = exports.EditRolePropertiesControllerV2 = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
const EditRolePropertiesControllerV2 = async (req, res) => {
    try {
        const { roleId, isModerator } = req.body;
        const editRole = await prisma_1.prisma.role.update({
            where: {
                id: roleId,
            },
            data: {
                joinedAt: new Date(),
                isModerator,
            },
        });
        const role = await prisma_1.prisma.role.findUnique({
            where: {
                id: roleId,
            },
        });
        res.status(200).json({ message: "success", editRole, role });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.EditRolePropertiesControllerV2 = EditRolePropertiesControllerV2;
const EditGroupJointPropertiesControllerV3 = async (req, res) => {
    try {
        const { userId, groupId, isModerator } = req.body;
        const editGroup = await prisma_1.prisma.userGroups.upsert({
            where: {
                userId_groupId: { userId, groupId },
            },
            update: {
                joinedAt: new Date(),
                isModerator,
            },
            create: {
                userId,
                groupId,
                joinedAt: new Date(),
                isModerator,
            },
        });
        res.status(200).json({ message: "success", editGroup });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.EditGroupJointPropertiesControllerV3 = EditGroupJointPropertiesControllerV3;
const connectRoleToUserControllerV1 = async (req, res) => {
    try {
        const { roleIds, userId } = req.body;
        const connectRole = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                roles: {
                    connect: roleIds.map((id) => ({ id })),
                },
            },
            include: {
                roles: true,
                userGroups: {
                    include: {
                        group: true,
                    },
                },
            },
        });
        res.status(200).json({ success: connectRole });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.connectRoleToUserControllerV1 = connectRoleToUserControllerV1;
const connectUserToRoleControllerV2 = async (req, res) => {
    try {
        const { userIds, roleId } = req.body;
        const connectUser = await prisma_1.prisma.role.update({
            where: {
                id: roleId,
            },
            data: {
                users: {
                    connect: [...userIds.map((id) => ({ id }))],
                },
            },
            include: {
                users: {
                    include: {
                        userGroups: true,
                        roles: true,
                    },
                },
            },
        });
        res.status(200).json({ success: connectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.connectUserToRoleControllerV2 = connectUserToRoleControllerV2;
const connectGroupsToUserControllerV3 = async (req, res) => {
    try {
        const { userId, groupIds } = req.body;
        const connectGroups = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                userGroups: {
                    connect: groupIds.map((id) => ({ id })),
                }, // if you
            },
            include: {
                roles: true,
                userGroups: {
                    include: {
                        group: true,
                    },
                },
            },
        });
        res.status(200).json({ message: "success", connectGroups });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.connectGroupsToUserControllerV3 = connectGroupsToUserControllerV3;
// ❌ wrong, i know why
const connectUsersToGroupsControllerV4 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const connectUser = prisma_1.prisma.group.update({
            where: {
                id: groupId,
            },
            data: {
                userGroups: {
                    // auto complete not suggesting group 😭
                    connect: userIds.map((id) => id),
                },
            },
            include: {
                userGroups: {
                    include: {
                        user: true,
                        group: true,
                    },
                },
            },
        });
        res.status(200).json({ message: "success", connectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.connectUsersToGroupsControllerV4 = connectUsersToGroupsControllerV4;
const connectUsersToGroupsControllerV6 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const connectUser = await prisma_1.prisma.userGroups.createMany({
            data: userIds.map((userId) => ({ userId, groupId })),
            skipDuplicates: true,
        });
        const group = await prisma_1.prisma.userGroups.findMany({
            where: {
                id: groupId,
            },
        });
        res.status(200).json({ message: "success", connectUser, group });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.connectUsersToGroupsControllerV6 = connectUsersToGroupsControllerV6;
const connectUsersToGroupsControllerV7 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const upsert = await prisma_1.prisma.userGroups.upsert({
            where: {
                userId_groupId: userIds.map((userId) => ({ userId, groupId })),
            },
            update: {},
            create: userIds.map((userId) => ({ userId, groupId })),
        });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.connectUsersToGroupsControllerV7 = connectUsersToGroupsControllerV7;
const disconnectRoleFromUserV8 = async (req, res) => {
    try {
        const { roleId, userId } = req.body;
        const disconnectRole = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                roles: {
                    disconnect: {
                        id: roleId,
                    },
                },
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "success", disconnectRole });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectRoleFromUserV8 = disconnectRoleFromUserV8;
const disconnectUserFromRoleV9 = async (req, res) => {
    try {
        const { userId, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.delete({
            where: {
                userId_groupId: {
                    userId,
                    groupId,
                },
            },
            include: {
                user: true,
            },
        });
        const User = await prisma_1.prisma.users.findUnique({
            where: {
                id: userId,
            },
            include: {
                userGroups: {
                    include: {
                        group: true,
                    },
                },
            },
        });
        res.status(200).json({
            message: "success",
            disconnectUser,
            User,
        });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUserFromRoleV9 = disconnectUserFromRoleV9;
const disconnectUsersFromRoleControllerV10 = async (req, res) => {
    try {
        const { userIds, role } = req.body;
        const disconnectUsers = await prisma_1.prisma.role.update({
            where: {
                role,
            },
            data: {
                users: {
                    disconnect: userIds.map((id) => ({ id })),
                },
            },
            include: {
                users: true,
            },
        });
        res.status(200).json({ message: "success", disconnectUsers });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUsersFromRoleControllerV10 = disconnectUsersFromRoleControllerV10;
const disconnectUsersFromGroupsControllerV11 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.deleteMany({
            where: {
                OR: userIds.map((userId) => ({ userId, groupId })),
            },
        });
        res.status(200).json({ message: "success", disconnectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUsersFromGroupsControllerV11 = disconnectUsersFromGroupsControllerV11;
const disconnectUsersFromGroupsControllerV12 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.deleteMany({
            where: userIds.map((userId) => ({ userId, groupId })),
        });
        res.status(200).json({ message: "success", disconnectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUsersFromGroupsControllerV12 = disconnectUsersFromGroupsControllerV12;
const disconnectUsersFromGroupsControllerV13 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.deleteMany({
            where: {
                groupId,
                userId: { in: userIds },
            },
        });
        res.status(200).json({ message: "success", disconnectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUsersFromGroupsControllerV13 = disconnectUsersFromGroupsControllerV13;
const replaceRoleForUserControllerV14 = async (req, res) => {
    try {
        const { userId, newRoleId } = req.body;
        const replaceRole = await prisma_1.prisma.users.update({
            where: { id: userId },
            data: {
                roles: {
                    set: [],
                    connect: [{ id: newRoleId }],
                },
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "success", replaceRole });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.replaceRoleForUserControllerV14 = replaceRoleForUserControllerV14;
const replaceGroupForUserControllerV16 = async (req, res) => {
    try {
        const { userId, newUserGroupIds } = req.body;
        await prisma_1.prisma.userGroups.deleteMany({
            where: {
                userId,
            },
        });
        const userGroup = await prisma_1.prisma.userGroups.createMany({
            data: newUserGroupIds.map((groupId) => ({ userId, groupId })),
            skipDuplicates: true,
        });
        res.status(200).json({ message: "success", userGroup });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.replaceGroupForUserControllerV16 = replaceGroupForUserControllerV16;
const replaceGroupForUserWithUpsertControllerV17 = async (req, res) => {
    try {
        const { userId, newUserGroupIds } = req.body;
        await prisma_1.prisma.userGroups.deleteMany({
            where: {
                userId,
            },
        });
        const upsert = await Promise.all(newUserGroupIds.map((groupId) => prisma_1.prisma.userGroups.upsert({
            where: {
                userId_groupId: { userId, groupId }
            },
            update: {},
            create: { userId, groupId },
        })));
        res.status(200).json({ message: "success", upsert });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.replaceGroupForUserWithUpsertControllerV17 = replaceGroupForUserWithUpsertControllerV17;
// here is is now review , so i can give your review to the previous chat so the previous you cna undastand what i have done with out share the whold ts file , chat gpt has limited file upload without premul thats why i dont want to shere it in the previous aka main chat , hop youll 
