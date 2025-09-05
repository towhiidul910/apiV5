"use strict";
// Update metadata for multiple user-group connections in bulk.
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteAUserCleanUpJoin = exports.ReplaceUserRoleAndAddGroupConnectionControllerV10 = exports.ConnectMultiUserToMultiGroupControllerV9 = exports.ConnectMultiUserToMultiGroupControllerV8 = exports.softDeleteWithCornUserControllerV7 = exports.softDeleteUserControllerV6 = exports.getAllNoneDeletedUserControllerV5 = exports.metadataBulkUpdateControllerV4 = exports.metadataBulkUpdateControllerV3 = exports.metadataBulkUpdateControllerV2 = exports.metadataBulkUpdateControllerV1 = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
const metadataBulkUpdateControllerV1 = async (req, res) => {
    try {
        const { userId, groupIds, isModerator } = req.body;
        const editJoint = await Promise.all(groupIds.map((groupId) => prisma_1.prisma.userGroups.upsert({
            where: {
                userId_groupId: { userId, groupId },
            },
            update: { isModerator, joinedAt: new Date() },
            create: { userId, groupId, isModerator, joinedAt: new Date() },
        })));
        res.status(200).json({
            message: "success",
            editJoint,
        });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.metadataBulkUpdateControllerV1 = metadataBulkUpdateControllerV1;
//
const metadataBulkUpdateControllerV2 = async (req, res) => {
    try {
        const { userId, groupIds, isModerator } = req.body;
        const update = await prisma_1.prisma.userGroups.createMany({
            data: groupIds.map((groupId) => ({
                joinedAt: new Date(),
                groupId,
                userId,
                isModerator,
            })),
            skipDuplicates: true, // it about the unique file ,
        });
        res.status(200).json({
            message: "success",
            update,
        });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.metadataBulkUpdateControllerV2 = metadataBulkUpdateControllerV2;
//Will throw an error if any row doesn’t exist (because update expects a match).
// Good for “update moderator status for specific group memberships.”
const metadataBulkUpdateControllerV3 = async (req, res) => {
    try {
        const { userId, groupIds, isModerator } = req.body;
        const update = await Promise.all(groupIds.map((groupId) => prisma_1.prisma.userGroups.update({
            where: {
                userId_groupId: { userId, groupId },
            },
            data: {
                joinedAt: new Date(),
                isModerator,
            },
        })));
        const joint = await prisma_1.prisma.userGroups.findMany({
            where: {
                userId,
            },
        });
        res.status(200).json({
            message: "success",
            update,
            joint,
        });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.metadataBulkUpdateControllerV3 = metadataBulkUpdateControllerV3;
const metadataBulkUpdateControllerV4 = async (req, res) => {
    try {
        const { userId, groupIds, isModerator } = req.body;
        const update = await prisma_1.prisma.userGroups.updateMany({
            where: {
                userId,
                groupId: { in: groupIds },
            },
            data: { isModerator, joinedAt: new Date() },
        });
        res.status(200).json({ update });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.metadataBulkUpdateControllerV4 = metadataBulkUpdateControllerV4;
// soft delete user
const getAllNoneDeletedUserControllerV5 = async (req, res) => {
    try {
        const users = await prisma_1.prisma.users.findMany({
            where: {
                deleted: false,
            },
            include: {
                posts: {
                    include: {
                        comments: true,
                    },
                },
                address: {
                    include: {
                        geo: true,
                    },
                },
                userGroups: {
                    include: {
                        group: true,
                    },
                },
                roles: true,
            },
        });
        res.status(200).json({ users });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.getAllNoneDeletedUserControllerV5 = getAllNoneDeletedUserControllerV5;
// soft delete,
const softDeleteUserControllerV6 = async (req, res) => {
    try {
        const { userId } = req.body;
        const softDeleteUser = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                deleted: true,
            },
        });
        res.status(200).json({ softDeleteUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.softDeleteUserControllerV6 = softDeleteUserControllerV6;
// soft delete,
const softDeleteWithCornUserControllerV7 = async (req, res) => {
    try {
        const { userId } = req.body;
        const softDeleteUser = await prisma_1.prisma.users.update({
            where: {
                id: userId,
            },
            data: {
                deleted: true,
                deleteAt: new Date(),
            },
        });
        // i added corn in corn.ts
        res.status(200).json({ softDeleteUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.softDeleteWithCornUserControllerV7 = softDeleteWithCornUserControllerV7;
// Add multiple users to multiple groups at once (createMany).
const ConnectMultiUserToMultiGroupControllerV8 = async (req, res) => {
    try {
        const { userIds, groupIds } = req.body;
        // Without flatMap, using map would give you a nested array: [[1,2],[2,4],[3,6]]. // and createMany cannot user in
        const createUG = await prisma_1.prisma.userGroups.createMany({
            data: userIds.flatMap((userId) => groupIds.map((groupId) => ({ userId, groupId }))),
            skipDuplicates: true,
        });
        res.status(200).json({ createUG });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.ConnectMultiUserToMultiGroupControllerV8 = ConnectMultiUserToMultiGroupControllerV8;
// Add multiple users to multiple groups at once (createMany).
const ConnectMultiUserToMultiGroupControllerV9 = async (req, res) => {
    try {
        const { userIds, groupIds } = req.body;
        // Without flatMap, using map would give you a nested array: [[1,2],[2,4],[3,6]]. // and createMany cannot user in
        const createUG = await prisma_1.prisma.userGroups.createMany({
            data: userIds.flatMap((userId) => groupIds.map((groupId) => ({ userId, groupId }))),
            skipDuplicates: true,
        });
        res.status(200).json({ createUG });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.ConnectMultiUserToMultiGroupControllerV9 = ConnectMultiUserToMultiGroupControllerV9;
// transaction
const ReplaceUserRoleAndAddGroupConnectionControllerV10 = async (req, res) => {
    try {
        const { userId, newRole, isModerator, groupId } = req.body;
        await prisma_1.prisma.$transaction([
            prisma_1.prisma.users.update({
                where: {
                    id: userId,
                },
                data: {
                    roles: { set: [], connect: [{ id: newRole }] },
                },
            }),
            prisma_1.prisma.userGroups.create({
                data: { userId, groupId, joinedAt: new Date(), isModerator },
            }),
        ]);
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.ReplaceUserRoleAndAddGroupConnectionControllerV10 = ReplaceUserRoleAndAddGroupConnectionControllerV10;
const DeleteAUserCleanUpJoin = async (req, res) => {
    try {
        const { userId } = req.body;
        await prisma_1.prisma.$transaction(async (tx) => {
            await tx.userGroups.deleteMany({
                where: { userId },
            });
            await tx.user.delete({
                where: { id: userId }
            });
        });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.DeleteAUserCleanUpJoin = DeleteAUserCleanUpJoin;
