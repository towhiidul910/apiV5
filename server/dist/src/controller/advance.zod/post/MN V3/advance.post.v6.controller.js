"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditGroupJointPropertiesControllerV3 = exports.EditRolePropertiesControllerV2 = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
// ❌ wrong cannot update properties in the join table in the implicit N:M relation, i tried so many different way
// export const createMetaDataInRoleControllerV1 = async (req: Request, res: Response) => {
//     try {
//         const {userId, roleId} = req.body
//         await prisma.users.update({
//             where: {
//                 id: userId
//             },
//             data: {
//                 roles: {
//                     set: {
//                         where: {
//                             id: roleId
//                         },
//                         data: {
//                             joinedAt: new Date()
//                         }
//                     }
//                 }
//             },
//         })
//     } catch (err) {}
// }
// if we want to update property we have to do it form the role which change in the role will apply to every one any way. for example if we make Admin isModerator: true then all the user that role Admin will get that isModerator: true. we cannot make a Admin isModerator: false.
// we can edit role properties in the role it self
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
// that where manual N:M come in , we don't keep isModerator or joinAt inside role it self we keep it in the join table , but in Implicit join table is hidden we cannot access it nad keeping the joinedAt and isModerator defeat the whole purpose as we explain earlier.
// edit  user group -> join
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
