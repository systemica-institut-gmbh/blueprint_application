import { loadConfig } from "@blueprint/shared/utils/env/loadConfig";
import path from "path";

// Load environment variables for tests
loadConfig(path.resolve(__dirname, ".."), "shared");

// Set test environment
process.env.NODE_ENV = "test";
process.env.LOG_LEVEL = "error"; // Reduce log noise during tests

// Mock external services if needed
// Vitest provides these globally, no need to define them
