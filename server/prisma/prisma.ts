// possibally for advance 4th 
// import { PrismaClient } from "@prisma/client";

// export const prisma = new PrismaClient()

// We only want ONE instance of PrismaClient for the entire app.
// This avoids "too many connections" during development (or production).

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "error", "warn"], // Optional: logs for debugging
  });

// In development, attach to global object so it's reused
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
