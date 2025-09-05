/*
  Warnings:

  - You are about to drop the column `deleteAt` on the `Company` table. All the data in the column will be lost.
  - You are about to drop the column `deleted` on the `Company` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Company" DROP COLUMN "deleteAt",
DROP COLUMN "deleted";

-- AlterTable
ALTER TABLE "public"."Users" ADD COLUMN     "deleteAt" TIMESTAMP(3),
ADD COLUMN     "deleted" BOOLEAN NOT NULL DEFAULT true;
