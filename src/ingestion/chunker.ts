export function chunkText(
  text: string,
  chunkSize = 50,
  overlap = 10
): string[] {

  const sentences = text
    .replace(/\n/g, " ")
    .split(/(?<=[.!?])\s+/);

  const chunks: string[] = [];
  let currentChunk: string[] = [];

  let tokenCount = 0;

  for (const sentence of sentences) {
    const tokens = sentence.split(" ").length;

    if (tokenCount + tokens > chunkSize) {
      chunks.push(currentChunk.join(" "));

      const words = currentChunk.join(" ").split(" ");
      const overlapWords = words.slice(-overlap);
      currentChunk = [overlapWords.join(" ")];
      tokenCount = currentChunk.join(" ").split(" ").length;
    }

    currentChunk.push(sentence);
    tokenCount += tokens;
  }

  if (currentChunk.length > 0) {
    chunks.push(currentChunk.join(" "));
  }

  return chunks;
}