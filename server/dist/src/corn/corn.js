"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.softDeleteUser = void 0;
const prisma_1 = require("../../prisma/prisma"); // your Prisma client
const node_cron_1 = __importDefault(require("node-cron"));
// 1️⃣ Soft delete route (controller)
const softDeleteUser = async (req, res) => {
    try {
        const { userId } = req.body;
        await prisma_1.prisma.users.updateMany({
            where: { id: { in: userId } },
            data: { deleted: true, deleteAt: new Date() },
        });
        res.status(200).json({ message: "User moved to trash" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.softDeleteUser = softDeleteUser;
// 2️⃣ Cron job to permanently delete after 30 seconds (for testing) // but in real world it suppose to be for days or week
node_cron_1.default.schedule("*/60 * * * * *", async () => {
    console.log("Running 🌽 cron job to purge deleted users...");
    const result = await prisma_1.prisma.users.deleteMany({
        where: {
            deleted: true,
            deleteAt: { lt: new Date(Date.now() - 60 * 1000) }, // for now older than 30s // but in real world it suppose to be for days or week
        },
    });
    if (result.count > 0)
        console.log(`Purged ${result.count} users`);
});
