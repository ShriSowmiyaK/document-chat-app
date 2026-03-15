import { answerQuery } from "../search/retriever.js";
import { compressContext } from "../utils/compressor.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export async function askResult(query: string, onChunk: (text: string) => void): Promise<void> {
  const docs = await answerQuery(query);
  const context = compressContext(docs);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash",systemInstruction: "You are a helpful assistant. You must ONLY answer questions based on the provided context. If the answer is not in the context, say 'I do not have enough information in my database'." });
  
  const result = await model.generateContentStream(`Context: ${context}\n\nQuestion: ${query}`);
  for await (const chunk of result.stream) {
    if (chunk.text()) onChunk(chunk.text());
  }
}