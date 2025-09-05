"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const prisma = new client_1.PrismaClient();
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
