import { loadConfig } from "@blueprint/shared/utils";
// Load environment variables from .env file
loadConfig(__dirname, "..", "shared");

import "tsconfig-paths/register";

import { initBullMQInstance } from "@blueprint/worker/api/config/bullMQConfig";

// Connect to bullMQ
initBullMQInstance();

console.log("Worker started from application level");
