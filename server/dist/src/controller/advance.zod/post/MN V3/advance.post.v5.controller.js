"use strict";
// connect role to user
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceGroupForUserWithUpsertControllerV17 = exports.replaceGroupForUserControllerV16 = exports.replaceRoleForUserControllerV15 = exports.replaceRoleForUserControllerV14 = exports.disconnectUsersFromGroupsControllerV13 = exports.disconnectUsersFromGroupsControllerV12 = exports.disconnectUsersFromGroupsControllerV11 = exports.disconnectUsersFromRoleControllerV10 = exports.disconnectUserFromRoleV9 = exports.disconnectRoleFromUserV8 = exports.connectUsersToGroupsControllerV7 = exports.connectUsersToGroupsControllerV6 = exports.connectUsersToGroupsControllerV4 = exports.connectGroupsToUserControllerV3 = exports.connectUserToRoleControllerV2 = exports.connectRoleToUserControllerV1 = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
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
// connect users to role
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
// connect groups to user (it's manually added NM connection and we made the userGroups), it replace existing user id with the body userId
// and if you remember in 1:m we use to made the relation with a PK (userId) in the M side , which connect the post inside the Users, so when we change the PK inside the post to other user id then the post will belong to that other user.
// kinda same way we are doing this manual N:M , we connect the user to a userGroup array and the user group array to a group , in real N:M prima handle it by it self under the hood (which is better). but in here we are handling that by our self , so whats happens in this function we are picking a userGroup by its userGroup.id and replacing it userGroup.userId (pk) property with the req.body.userId. so the req.body.userId get what ever the userGroup has aka the group, which is fucking dumb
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
// you cannot connect group (manual join table) like role (automatically join)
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
// this is the one way to connect a group with multiply ple user,
// here we are creating new columns , a row exist then skip it and create which one doesn't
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
// and also we can do that with upsert = update if exists, create if not
// now in tis case upsert is overkill. It’s designed for full models where you might want to change fields if the row exists, we just have two fields userId and groupId
// when to use upsert : upsert is for models that have extra fields besides the unique key aka {userId, groupId }. suppose we have joinedAt time and we want to update that as well then in that case well use upsert
// https://chatgpt.com/s/t_68b800ecea0c819188e4b6df73c82486
const connectUsersToGroupsControllerV7 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const upsert = await prisma_1.prisma.userGroups.upsert({
            where: {
                userId_groupId: userIds.map((userId) => ({ userId, groupId })), // in prima we did @@unique([userId, groupId]) , so now we must point to a unique field or @@unique combo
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
// disconnect role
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
// disconnect groups
const disconnectUserFromRoleV9 = async (req, res) => {
    try {
        const { userId, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.delete({
            where: {
                userId_groupId: {
                    // ⚠️ Prisma requires a UNIQUE identifier for `delete`.
                    // In this join table, neither `userId` nor `groupId` is unique on its own,
                    // but together they form a composite unique key (`@@unique([userId, groupId])`).
                    // So we must use `userId_groupId` to target exactly ONE row.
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
// disconnect multiple users from a role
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
// disconnect multiple user form groups at once
// 🦕important delete vs delete many https://chatgpt.com/s/t_68b8297851688191a76a4bd98f03f4f1
// And vs OR https://chatgpt.com/s/t_68b8299d61b081918a3af7c8c0206c42
// final: https://chatgpt.com/s/t_68b8299d61b081918a3af7c8c0206c42
const disconnectUsersFromGroupsControllerV11 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.deleteMany({
            where: {
                OR: userIds.map((userId) => ({ userId, groupId })),
            },
            // Now Prisma deletes any row where userId = 1 AND groupId = 2 OR userId = 4 AND groupId = 2 OR userId = 8 AND groupId = 2. // ✅ Exactly what you want.
        });
        res.status(200).json({ message: "success", disconnectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUsersFromGroupsControllerV11 = disconnectUsersFromGroupsControllerV11;
// disconnect multiple user form groups at once ❌ wrong
const disconnectUsersFromGroupsControllerV12 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.deleteMany({
            where: userIds.map((userId) => ({ userId, groupId })), // by default And, so Prisma will look for a single row where userId = 1 AND userId = 4 AND userId = 8 AND groupId = 2. // That’s impossible — no single row can have multiple userIds. ✅ So it matches nothing.
        });
        res.status(200).json({ message: "success", disconnectUser });
    }
    catch (err) {
        console.error({ "error 😲": err });
        res.status(500).json({ "Internal server Error 😲": err });
    }
};
exports.disconnectUsersFromGroupsControllerV12 = disconnectUsersFromGroupsControllerV12;
// even cleaner
const disconnectUsersFromGroupsControllerV13 = async (req, res) => {
    try {
        const { userIds, groupId } = req.body;
        const disconnectUser = await prisma_1.prisma.userGroups.deleteMany({
            where: {
                groupId,
                userId: { in: userIds },
                //Shorter, faster, and easier to read. // Same result as the OR version.
                //Only rows where groupId = 2 AND userId is 1, 4, or 8 will be deleted
                //It will NOT delete rows where groupId = 2 but userId = 5.
                //It will NOT delete rows where userId = 1 but groupId ≠ 2.
                //WHERE groupId = 2 AND userId IN (1, 4, 8);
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
// replace roles for a user. - delete all previously role and add the new role, 1 at a time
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
// replace roles
const replaceRoleForUserControllerV15 = async (req, res) => {
    try {
        const { userId, newRoleIds } = req.body;
        const replaceRole = await prisma_1.prisma.users.update({
            where: { id: userId },
            data: {
                roles: {
                    set: [],
                    connect: newRoleIds.map((id) => ({ id })),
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
exports.replaceRoleForUserControllerV15 = replaceRoleForUserControllerV15;
// replace groups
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
// relation group with upsert
//in this case after deleteMany : every (userId, groupId) pair is gone, so the upsert’s where check is completely useless. Every upsert will always hit the create branch.
// but we learn promise.all and a different way of using map: https://chatgpt.com/s/t_68b84eb7cffc819181ed3144ac64c74f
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
