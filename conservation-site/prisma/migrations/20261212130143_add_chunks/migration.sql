-- CreateEnum
CREATE EXTENSION IF NOT EXISTS vector;
CREATE TYPE "ChunkSourceType" AS ENUM ('SPECIES', 'THREAT', 'ORGANIZATION', 'ARTICLE');

-- CreateTable
CREATE TABLE "Chunk" (
    "id" SERIAL NOT NULL,
    "sourceType" "ChunkSourceType" NOT NULL,
    "sourceId" INTEGER NOT NULL,
    "chunkIndex" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "contentHash" TEXT NOT NULL,
    "embedding" vector(768),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Chunk_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Chunk_sourceType_sourceId_chunkIndex_key" ON "Chunk"("sourceType", "sourceId", "chunkIndex");
