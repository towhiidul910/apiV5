"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MNGetTestV3 = exports.MNGetTestV2 = exports.MNGetTestV1 = exports.MNConnectControllerV2 = exports.MNConnectControllerV1 = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
const MNConnectControllerV1 = async (req, res) => {
    try {
        const { userId, roleIds } = req.body;
        const connectRole = await prisma_1.prisma.users.update({
            where: { id: userId },
            data: {
                roles: {
                    connect: roleIds.map((id) => ({ id })), // {id: id} aka only {id}
                },
            },
            include: {
                roles: true,
            },
        });
        const Users = await prisma_1.prisma.users.findMany();
        res.status(200).json({
            message: "Roles Connected Successfully",
            user: connectRole,
            users: Users,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNConnectControllerV1 = MNConnectControllerV1;
// connect user to role
const MNConnectControllerV2 = async (req, res) => {
    try {
        const { roleId, userId } = req.body;
        if (!Array.isArray(userId)) {
            return res.status(400).json({ message: "userId must be an array" });
        }
        const connect = await prisma_1.prisma.role.update({
            where: { id: roleId },
            data: {
                users: {
                    connect: userId.map((user) => ({ id: user }))
                }
            },
            include: {
                users: {
                    include: {
                        roles: {
                            include: {
                                users: true
                            }
                        },
                    }
                }
            }
        });
        const user = await prisma_1.prisma.users.findMany({
            where: {
                roles: {
                    some: {
                        id: roleId
                    }
                }
            },
            include: {
                roles: true
            }
        });
        res.status(200).json({ message: "success", connect, user });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNConnectControllerV2 = MNConnectControllerV2;
// export const MNGetTestV1 = async (req: Request, res: Response) => {
//   try {
//     const { roles } = req.body;
//       if (!Array.isArray(roles)) {
//       return res.status(400).json({ message: "roles must be an array" });
//     }
//     const UsersWRole = await prisma.users.findMany({
//       orderBy: {
//         id: "asc"
//       },
//       where: {
//         roles: {
//           some: {},
//           every: {
//             role: {
//               in: roles
//             }
//           },
//         },
//       },
//       include: {
//         roles: true
//       }
//     });
//     res.status(200).json({ message: "Successful", UsersWRole });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error", error });
//   }
// };
// without "in" inside some
// give me all the user with that satisfy the conation
const MNGetTestV1 = async (req, res) => {
    try {
        const { roles } = req.body;
        if (!Array.isArray(roles)) {
            return res.status(400).json({ message: "roles must be an array" });
        }
        const UsersWRole = await prisma_1.prisma.users.findMany({
            orderBy: {
                id: "asc",
            },
            where: {
                // the condition is : the user cannot have empty roles array, the all the roles will come from body the user must have them as roles.role
                // roles: {
                //   some: {}
                // },
                AND: [
                    ...roles.map((role) => ({ roles: { some: { role: role } } })), // ... spreads the array into individual objects inside AND, with out the spreads well end up with nested array
                    // {roles: {some: {id}}}
                ],
                // AND: roles.map((role) => ({ roles: { some: { role } } })),
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "Successful", UsersWRole });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNGetTestV1 = MNGetTestV1;
const MNGetTestV2 = async (req, res) => {
    try {
        const { roles } = req.body;
        if (!Array.isArray(roles)) {
            return res.status(400).json({ message: "roles must be an array" });
        }
        const UsersWRole = await prisma_1.prisma.users.findMany({
            orderBy: {
                id: "asc",
            },
            where: {
                AND: [
                    ...roles.map((role) => ({
                        roles: { some: { role: { equals: role }, mode: "insensitive" } },
                    })),
                ],
            },
            include: {
                roles: true,
            },
        });
        res.status(200).json({ message: "Successful", UsersWRole });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNGetTestV2 = MNGetTestV2;
// what is the difference between select and include inside where?
const MNGetTestV3 = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await prisma_1.prisma.users.findMany({
            where: {
                roles: {
                    some: {},
                    every: {
                        role: role,
                    },
                },
            },
            include: {
                roles: true,
                address: {
                    include: {
                        geo: true,
                    },
                },
                posts: {
                    include: {
                        comments: true,
                    },
                },
            },
        });
        res.status(200).json({ message: "success", user });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.MNGetTestV3 = MNGetTestV3;
