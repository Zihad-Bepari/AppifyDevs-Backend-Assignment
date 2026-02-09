/*
  Warnings:

  - You are about to drop the column `emailOtp` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `emailOtpExpiresAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `emailVerified` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `refreshTokenHash` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `resetOtp` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `resetOtpExpiresAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `file_instances` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "emailOtp",
DROP COLUMN "emailOtpExpiresAt",
DROP COLUMN "emailVerified",
DROP COLUMN "refreshTokenHash",
DROP COLUMN "resetOtp",
DROP COLUMN "resetOtpExpiresAt";

-- DropTable
DROP TABLE "file_instances";

-- DropEnum
DROP TYPE "FileType";
