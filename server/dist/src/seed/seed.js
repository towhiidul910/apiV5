"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import { PrismaClient } from "@prisma/client";
const fs_1 = __importDefault(require("fs"));
const client_1 = require("@prisma/client");
const path_1 = __importDefault(require("path"));
const prisma = new client_1.PrismaClient();
const users_json_1 = __importDefault(require("./seedData/users.json"));
const comments_json_1 = __importDefault(require("./seedData/comments.json"));
const posts_json_1 = __importDefault(require("./seedData/posts.json"));
const role_json_1 = __importDefault(require("./seedData/role.json"));
const groups_json_1 = __importDefault(require("./seedData/groups.json"));
const UserGroups_json_1 = __importDefault(require("./seedData/UserGroups.json"));
const seedFile = ["user.json"];
function getModelName(fileName) {
    return path_1.default.basename(fileName, ".json").toLowerCase();
}
async function seedData() {
    const dataFolder = path_1.default.join(__dirname, "seedData");
    for (const file of seedFile) {
        const modelName = getModelName(file);
        const filePath = path_1.default.join(dataFolder, file);
        const rawData = fs_1.default.readFileSync(filePath, "utf-8");
        const jsonData = JSON.parse(rawData);
        const model = prisma[modelName];
        if (!model) {
            console.error(`Model ${modelName} does not exist in Prisma schema.`);
            // continue;
        }
        for (const item of jsonData) {
            try {
                await model.create({ data: item });
                console.log(`Seeded ${modelName} with data:`, item);
            }
            catch (error) {
                console.error(`Error seeding ${modelName} with data:`, item, error);
            }
        }
    }
    //  for (const user of users) {
    //     await prisma.users.create({
    //       data: {
    //         id: user.id,
    //         name: user.name,
    //         username: user.username,
    //         email: user.email,
    //         street: user.address.street,
    //         suite: user.address.suite,
    //         city: user.address.city,
    //         zipcode: user.address.zipcode,
    //         lat: user.address.geo.lat,
    //         lng: user.address.geo.lng,
    //         phone: user.phone,
    //         website: user.website,
    //         companyName: user.company.name,
    //         catchPhrase: user.company.catchPhrase,
    //         bs: user.company.bs,
    //       },
    //     });
    //   }
    for (const u of users_json_1.default) {
        await prisma.users.create({
            data: {
                // id: u.id, // optional, Prisma can autoincrement if you skip this
                name: u.name,
                username: u.username,
                email: u.email,
                phone: u.phone,
                website: u.website,
                address: {
                    create: {
                        street: u.address.street,
                        suite: u.address.suite,
                        city: u.address.city,
                        zipcode: u.address.zipcode,
                        geo: {
                            create: {
                                lat: u.address.geo.lat,
                                lng: u.address.geo.lng,
                            },
                        },
                    },
                },
                company: {
                    create: {
                        name: u.company.name,
                        catchPhrase: u.company.catchPhrase,
                        bs: u.company.bs,
                    },
                },
                isActive: u.isActive,
                deleted: false,
                createdAt: new Date(),
            },
        });
    }
    // for (const u of users) {
    //   await prisma.address.create({
    //     data: {
    //        id: u.address.id, // this is not in the original json. Property 'id' does not exist on type '{ street: string; suite: string; city: string; zipcode: string; geo: { lat: string; lng: string; }; }'.ts(2339)
    //       userId: u.address.userId, // same as id , cannot do it like the post , because they dont fucking exist in the json,  but i typed it in the prisma schema, still why
    //       street: u.address.street,
    //       suite: u.address.suite,
    //       city: u.address.city,
    //       zipcode: u.address.zipcode,
    //       geo: {
    //         create: {
    //           lat: u.address.geo.lat,
    //           lng: u.address.geo.lng,
    //         },
    //       },
    //     }
    //   })
    // }
    for (const p of posts_json_1.default) {
        await prisma.post.create({
            data: {
                userId: p.userId,
                id: p.id,
                title: p.title,
                body: p.body,
            },
        });
    }
    for (const c of comments_json_1.default) {
        await prisma.comment.create({
            data: {
                postId: c.postId,
                name: c.name,
                email: c.email,
                body: c.body,
                id: c.id, // optional, Prisma can autoincrement if you skip this
            },
        });
    }
    for (const r of role_json_1.default) {
        await prisma.role.createMany({
            data: {
                role: r.role
            },
            skipDuplicates: true
        });
    }
    for (const u of groups_json_1.default) {
        await prisma.group.create({
            data: {
                name: u.name
            }
        });
    }
    for (const ug of UserGroups_json_1.default) {
        await prisma.userGroups.createMany({
            data: {
                userId: ug.userId,
                groupId: ug.groupId
            }
        });
    }
}
seedData()
    .then(() => {
    console.log("Seeding completed successfully.");
    return prisma.$disconnect();
})
    .catch((error) => {
    console.error("Error during seeding:", error);
    return prisma.$disconnect();
});
//  async function main() {
// //   // const filePath = path.join(__dirname, 'seedData', 'users.json');
// //   // const users = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
//   for (const user of users) {
//     await prisma.users.create({
//       data: {
//         id: user.id,
//         name: user.name,
//         username: user.username,
//         email: user.email,
//         street: user.address.street,
//         suite: user.address.suite,
//         city: user.address.city,
//         zipcode: user.address.zipcode,
//         lat: user.address.geo.lat,
//         lng: user.address.geo.lng,
//         phone: user.phone,
//         website: user.website,
//         companyName: user.company.name,
//         catchPhrase: user.company.catchPhrase,
//         bs: user.company.bs,
//       },
//     });
//   }
// }
// main()
//   .then(() => {
//     console.log('Seeding finished.');
//     prisma.$disconnect();
//   })
//   .catch((e) => {
//     console.error(e);
//     prisma.$disconnect();
//     process.exit(1);
//   });
