import { generateText } from "ai";
import { google } from '@ai-sdk/google';
import dotenv from "dotenv";
dotenv.config();
const askllm = async function (prompt) {
    try {
        const { text } = await generateText({
            model: google("models/gemini-3-flash-preview"),
            prompt: "What is love?",
            experimental_telemetry: { isEnabled: true,metadata:{name:"test-llm"} }
        });
        return text;
    } catch (error) {
        return error;
    }
}

export{
    askllm
}


