import { prisma } from "../../prisma/prisma"; // your Prisma client
import cron from "node-cron";

// 1️⃣ Soft delete route (controller)
export const softDeleteUser = async (req: any, res: any) => {
  try {
    const { userId } = req.body;
    await prisma.users.updateMany({
      where: { id: { in: userId } },
      data: { deleted: true, deleteAt: new Date() },
    });
    res.status(200).json({ message: "User moved to trash" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 2️⃣ Cron job to permanently delete after 30 seconds (for testing) // but in real world it suppose to be for days or week
cron.schedule("*/60 * * * * *", async () => {
  console.log("Running 🌽 cron job to purge deleted users...");
  
  const result = await prisma.users.deleteMany({
    where: {
      deleted: true,
      deleteAt: { lt: new Date(Date.now() - 60 * 1000) }, // for now older than 30s // but in real world it suppose to be for days or week
    },
  });
  if (result.count > 0) console.log(`Purged ${result.count} users`);
});
