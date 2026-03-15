import { connectDB } from "../config/database.js";
import { embedText } from "./embedder.js";
import { chunkText } from "./chunker.js";
import fs from "fs/promises";

export async function ingestDocument() {
  const db = await connectDB();
   const collection = db.collection("documents");
    const entireDoc = await fs.readFile("my-data.txt", "utf-8");
   const chunks = chunkText(entireDoc);

  for (const chunk of chunks) {
    const embedding = await embedText(chunk);

    await collection.insertOne({
      text: chunk,
      embedding
    });
  }

  console.log(`Ingested ${chunks.length} chunks`);
}
ingestDocument();
