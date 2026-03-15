import readline from "readline/promises";
import {askResult} from "./rag/ragPipeline.js"

async function startChat() {
    const rl = readline.createInterface({input: process.stdin, output: process.stdout});
    console.log("Type your question and press Enter. (Type 'exit' to quit)\n");
    while(true)
    {
        const question = await rl.question("You: ");
        if (question.toLowerCase() === "exit") {
            console.log("Goodbye!");
            rl.close();
            process.exit(0);
        }
        else
        {
             try {
            await askResult(question, (textChunk: string) => {
            process.stdout.write(textChunk);
            });
            console.log("\n");
            } catch (error) {
            console.error(error instanceof Error ? error.message : error);
            }
        }
    }
}
startChat();