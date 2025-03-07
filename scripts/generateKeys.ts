import fs from "fs";
import path from "path";
import inquirer from "inquirer";
import { fileURLToPath } from "url";
import chalk from "chalk";
import forge from "node-forge";

// const __dirname = path.dirname(fileURLToPath(import.meta.url));
// const __dirname = process.cwd();

const loadConfig = (envPath: string): void => {
  const envConfig = fs.readFileSync(envPath, "utf8");
  envConfig.split("\n").forEach((line) => {
    const [key, value] = line.split("=");
    process.env[key] = value;
  });
};

function generateAndSaveKeys(): {
  privateKeyPem: string;
  publicKeyPem: string;
} {
  // Generate RSA key pair
  const { privateKey, publicKey } = forge.pki.rsa.generateKeyPair(2048);

  // Convert keys to PEM format
  const privateKeyPem = forge.pki.privateKeyToPem(privateKey);
  const publicKeyPem = forge.pki.publicKeyToPem(publicKey);

  // Save keys to files
  fs.writeFileSync(
    path.join(process.cwd(), "..", "private_key.pem"),
    privateKeyPem
  );
  fs.writeFileSync(
    path.join(process.cwd(), "..", "public_key.pem"),
    publicKeyPem
  );

  return { privateKeyPem, publicKeyPem };
}

const updateEnvFile = async (
  envPath: string,
  newValues: Record<string, string>
) => {
  const env = fs.readFileSync(envPath, "utf8");
  const envConfig = env
    .split("\n")
    .map((line) => {
      const [key, value] = line.split("=");
      if (newValues[key]) {
        return `${key}=${newValues[key]}`;
      }
      return line;
    })
    .join("\n");

  fs.writeFileSync(envPath, envConfig);
  console.log(chalk.green(`${envPath} updated successfully!`));
};

export const generateAssymetricKeysAndUpdateEnv = async (
  envType: string,
  forceReplaceKeys: boolean
) => {
  loadConfig(path.join(__dirname, "..", `shared`, `.env.${envType}`));
  loadConfig(path.join(__dirname, "..", `backend`, `.env.${envType}`));

  if (
    process.env.S2S_PUBLIC_KEY &&
    process.env.S2S_PRIVATE_KEY &&
    !forceReplaceKeys
  ) {
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message:
          "The keys already exist in the env files. Do you want to overwrite them?",
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow("Skipping key generation..."));
      return;
    }
  }

  if (
    fs.existsSync(path.join(__dirname, "..", "private_key.pem")) &&
    fs.existsSync(path.join(__dirname, "..", "public_key.pem")) &&
    !forceReplaceKeys
  ) {
    const { confirm } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: "The keys already exist. Do you want to overwrite them?",
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow("Skipping key generation..."));
      return;
    }
  }

  generateAndSaveKeys();

  const privateKey = fs.readFileSync(
    path.join(__dirname, "..", "private_key.pem"),
    "utf8"
  );
  const publicKey = fs.readFileSync(
    path.join(__dirname, "..", "public_key.pem"),
    "utf8"
  );

  await updateEnvFile(
    path.join(__dirname, "..", `backend`, `.env.${envType}`),
    { S2S_PRIVATE_KEY: privateKey }
  );

  await updateEnvFile(path.join(__dirname, "..", `shared`, `.env.${envType}`), {
    S2S_PUBLIC_KEY: publicKey,
  });
};

// Normalize paths for comparison
const normalizePath = (path: string) =>
  path
    .replace(/\\/g, "/")
    .replace("%20", " ")
    .replace("///", "//")
    .toLowerCase();

// Check if the current module is the main module

// if (
//   normalizePath(import.meta.url) === normalizePath(`file://${process.argv[1]}`)
// ) {
if (normalizePath(__dirname) === normalizePath(`file://${process.argv[1]}`)) {
  generateAndSaveKeys();
}
