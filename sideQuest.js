// services/sidequestService.js
import { Sidequest } from "sidequest";

let started = false;

export const startSidequest = async ({ dashboard = false } = {}) => {
    if (started) return;

    await Sidequest.start({
        backend: {
            driver: "@sidequest/sqlite-backend",
            config: "./sidequest.sqlite",
        },

        // backend: {
        //   driver: "@sidequest/mongo-backend",
        //   config: "mongodb+srv://..."
        // },

        dashboard,
        manualJobResolution: true, // Enable manual job resolution
        jobsFilePath: "D:/node js app/fastify_langfuse_ai_sdk/sidequest.jobs.js",
    });

    started = true;
    console.info("Sidequest started");
};

// Generic enqueue helper: accepts a Job class (subclass of Sidequest.Job)
export const enqueueJob = async (JobClass, ...args) => {
    if (!started) {
        await startSidequest();
    }

    const job = await Sidequest.build(JobClass).enqueue(...args);
    console.info({ jobId: job?.id ?? job }, "Job enqueued");

    return job;
};

// Optional: get job info
export const getJob = async (jobId) => {
    if (!started) await startSidequest();

    const job = await Sidequest.job.get(Number(jobId));
    console.log("Job", job);

    return job?.result;
};

// Graceful shutdown
export const stopSidequest = async () => {
    try {
        if (started && typeof Sidequest.stop === "function") {
            await Sidequest.stop();
            console.info("Sidequest stopped");
        }
    } finally {
        started = false;
    }
};
