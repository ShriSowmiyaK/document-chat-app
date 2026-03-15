import { connectDB } from "../config/database.js";
import { embedText } from "../ingestion/embedder.js";

interface SearchResult {
  text: string;
  score: number;
}

export async function answerQuery(query: string): Promise<SearchResult[]> {
    const db = await connectDB();
    const collection = db.collection("documents");
    const queryEmbedding = await embedText(query);
  //   return await collection.aggregate<SearchResult>([
  //   {
  //     $rankFusion: {
  //       input: {
  //         pipelines: {
  //           vectorPipeline: [
  //             { $vectorSearch: { index: "vector_index", path: "embedding", queryVector: queryEmbedding, numCandidates: 50, limit: 10 } }
  //           ],
  //           textPipeline: [
  //             { $search: { index: "text_index", text: { query: query, path: "text" } } }
  //           ]
  //         }
  //       },
  //       combination: { weights: { vectorPipeline: 0.7, textPipeline: 0.3 } }
  //     }
  //   },
  //   { $limit: 3 }
  // ]).toArray();
      return await collection.aggregate<SearchResult>([
      {
        $vectorSearch: {
          index: "vector_index",
          path: "embedding",
          queryVector: queryEmbedding,
          numCandidates: 50,
          limit: 5
        }
      },
      {
        $project: {
          text: 1,
          score: { $meta: "vectorSearchScore" }
        }
      }
    ]).toArray();
}
