
import { loadConfig } from "@blueprint/shared/utils";

process.env.NODE_ENV = "development";

// Load .env files in the desired order
loadConfig(process.cwd()); // Load backend/.env last
loadConfig(process.cwd(), "..", "shared"); // Load shared/.env second

// console.log(process.env);
// console.log(process.cwd());

console.log('Test setup initialized From Blueprint Application Backend!');
