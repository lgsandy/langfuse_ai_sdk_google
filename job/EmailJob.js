// jobs/EmailJob.js
import { Job } from "sidequest";
import { askllm } from "../agent.js";
import "../traces_langfuse.js";
import { startActiveObservation, updateActiveTrace } from "@langfuse/tracing";

export class EmailJob extends Job {
    async run(to, subject, body,) {
        return await startActiveObservation("ask-llm", async (span) => {
            updateActiveTrace({
                name: `Job created`,
                input: "user@example.com"
            });
            await new Promise((r) => setTimeout(r, 20000));
            console.log(`Sending email to ${to}: ${subject}`);
            const res = await askllm("hello");
            span.update({ output: res });
            updateActiveTrace({ output: res });
            return { sent: true, timestamp: new Date() };
        })

    }
}

