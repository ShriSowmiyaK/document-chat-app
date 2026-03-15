export interface Document {
  text: string;
  score: number;
}

export function compressContext(docs: Document[], maxTotalChars: number = 8000): string {
  if (!docs || docs.length === 0) {
    return "No relevant context found.";
  }

  let contextString = docs
    .map((doc, index) => `[Source ${index + 1}]:\n${doc.text}`)
    .join("\n\n---\n\n");

  if (contextString.length > maxTotalChars) {
    return contextString.substring(0, maxTotalChars) + "...[truncated]";
  }

  return contextString;
}