/*
  Warnings:

  - You are about to drop the column `bs` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `catchPhrase` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `companyName` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `lat` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `lng` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `street` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `suite` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `zipcode` on the `Users` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[username]` on the table `Users` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[email]` on the table `Users` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
CREATE SEQUENCE "public".users_id_seq;
ALTER TABLE "public"."Users" DROP COLUMN "bs",
DROP COLUMN "catchPhrase",
DROP COLUMN "city",
DROP COLUMN "companyName",
DROP COLUMN "lat",
DROP COLUMN "lng",
DROP COLUMN "street",
DROP COLUMN "suite",
DROP COLUMN "zipcode",
ALTER COLUMN "id" SET DEFAULT nextval('"public".users_id_seq'),
ALTER COLUMN "phone" DROP NOT NULL,
ALTER COLUMN "website" DROP NOT NULL;
ALTER SEQUENCE "public".users_id_seq OWNED BY "public"."Users"."id";

-- CreateTable
CREATE TABLE "public"."Address" (
    "id" SERIAL NOT NULL,
    "street" TEXT NOT NULL,
    "suite" TEXT,
    "city" TEXT NOT NULL,
    "zipcode" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Geo" (
    "id" SERIAL NOT NULL,
    "lat" TEXT NOT NULL,
    "lng" TEXT NOT NULL,
    "addressId" INTEGER NOT NULL,

    CONSTRAINT "Geo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Company" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "catchPhrase" TEXT,
    "bs" TEXT,
    "userId" INTEGER,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Address_userId_key" ON "public"."Address"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Geo_addressId_key" ON "public"."Geo"("addressId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_userId_key" ON "public"."Company"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Users_username_key" ON "public"."Users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_key" ON "public"."Users"("email");

-- AddForeignKey
ALTER TABLE "public"."Address" ADD CONSTRAINT "Address_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Geo" ADD CONSTRAINT "Geo_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "public"."Address"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Company" ADD CONSTRAINT "Company_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."Users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
