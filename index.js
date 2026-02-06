// traces must be imported for side effects
import "./traces_langfuse.js";

// import { askllm } from "./manualAgent.js";
import { startSidequest, enqueueJob, getJob } from "./sideQuest.js";
import { EmailJob } from "./job/EmailJob.js";

import Fastify from "fastify";

const fastify = Fastify({
  logger: true,
});

// Declare routes
fastify.get("/", async (request, reply) => {
  const job = await enqueueJob(
    EmailJob,
    "user@example.com",
    "Welcome!",
    "Thanks for signing up!"
  );
    console.log("Jpb details:",job);
  reply.send({ hello: "world" });
});

fastify.get("/api/llm", async (request, reply) => {
//   const res = await askllm("What is the creator of LLM?");
  reply.send({ result: res });
});

async function main() {
  await startSidequest();

  try {
    await fastify.listen({ port: 3001 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

// Run the server
main();
