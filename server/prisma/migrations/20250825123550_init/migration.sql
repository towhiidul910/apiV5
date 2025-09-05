/*
  Warnings:

  - You are about to drop the `Address` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Company` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Geo` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `phone` on table `Users` required. This step will fail if there are existing NULL values in that column.
  - Made the column `website` on table `Users` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."Address" DROP CONSTRAINT "Address_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Company" DROP CONSTRAINT "Company_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Geo" DROP CONSTRAINT "Geo_addressId_fkey";

-- AlterTable
ALTER TABLE "public"."Users" ADD COLUMN     "bs" TEXT,
ADD COLUMN     "catchPhrase" TEXT,
ADD COLUMN     "city" TEXT,
ADD COLUMN     "companyName" TEXT,
ADD COLUMN     "lat" TEXT,
ADD COLUMN     "lng" TEXT,
ADD COLUMN     "street" TEXT,
ADD COLUMN     "suite" TEXT,
ADD COLUMN     "zipcode" TEXT,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "phone" SET NOT NULL,
ALTER COLUMN "website" SET NOT NULL;
DROP SEQUENCE "Users_id_seq";

-- DropTable
DROP TABLE "public"."Address";

-- DropTable
DROP TABLE "public"."Company";

-- DropTable
DROP TABLE "public"."Geo";
