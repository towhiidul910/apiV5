/*
  Warnings:

  - A unique constraint covering the columns `[userId,groupId]` on the table `UserGroups` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "UserGroups_userId_groupId_key" ON "public"."UserGroups"("userId", "groupId");
