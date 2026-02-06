import { generateText } from "ai";
import { google } from '@ai-sdk/google';
import { startActiveObservation, updateActiveTrace } from "@langfuse/tracing";
import { enqueueJob } from "./sideQuest.js";
import { EmailJob } from "./sidequest.jobs.js";
import dotenv from "dotenv";
dotenv.config();

const askllm = async function (prompt) {
  return await startActiveObservation("ask-llm", async (span) => {
    try {
      span.update({ input: prompt });
    const job = await enqueueJob(EmailJob, "user@example.com", "Welcome!", "Thanks for signing up!");
      updateActiveTrace({
        name: `Job created`,
        input: "user@example.com"
      });

      const { text } = await generateText({
        model: google("models/gemini-3-flash-preview"),
        prompt: prompt,
      });

      span.update({ output: text });
      updateActiveTrace({ output: text });
      
      return text;
    } catch (error) {
      return error;
    }
  });
}

export { askllm }