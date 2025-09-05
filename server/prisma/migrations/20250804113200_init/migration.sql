/*
  Warnings:

  - A unique constraint covering the columns `[fakeId]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "User_fakeId_key" ON "public"."User"("fakeId");
