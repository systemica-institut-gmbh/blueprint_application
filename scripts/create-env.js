import chalk from "chalk";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { createInterface } from "readline";
import { join, dirname } from "path";
import { fileURLToPath } from 'url';
import { generateKeyPairSync } from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Check if --default flag is provided
const isDefaultFlagSet = process.argv.includes("--default");

const promptUser = (key, defaultValue, flag = true) => {
  return new Promise((resolve) => {
    if (flag && isDefaultFlagSet) {
      // If --default flag is set, use the default value without prompting
      console.log(`${chalk.blueBright.bold(key)} set to default value: ${chalk.gray(defaultValue)}`);
      resolve(defaultValue);
    } else {
      rl.question(
        `${chalk.bold(`Enter value for ${key}`)} ${chalk.gray(`> ${defaultValue}`)}: `,
        (answer) => {
          resolve(answer || defaultValue);
        }
      );
    }
  });
};

const createEnvFile = async (envType, scope) => {
  const envFilePath = join(__dirname, "..", `${scope}/.env.${envType}`);
  // prompt if env already exist to prevent overriding
  if (existsSync(envFilePath) && !isDefaultFlagSet) {
    const shouldContinue = await promptUser(`${chalk.blueBright.bold(`${scope}/.env.${envType}`)} already exist! Do you want to continue? (y/n)`, "n");
    if (shouldContinue.trim() == "n") {
      return;
    }
  }
  console.log('\n');

  const envExamplePath = join(__dirname, "..", `${scope}/.env.example`);
  const envExampleContent = readFileSync(envExamplePath, "utf-8");

  const lines = envExampleContent.split("\n");
  const envValues = {};
  
  const processedLines = await Promise.all(
    lines.map(async (line) => {
      if (!line || line.startsWith("#")) {
        // Retain empty lines and comments
        return line;
      }

      const [key, defaultValue] = line.split("=");
      const userValue = await promptUser(chalk.blueBright.bold(key.trim()), (defaultValue || "").trim());
      envValues[key.trim()] = userValue;

      return `${key.trim()}=${userValue}`;
    })
  );

  // const envContent = processedLines.join("\n");
  // const envVariables = envExampleContent.split("\n").filter((line) => line && !line.startsWith("#"));

  // const envValues = {};
  // for (const variable of envVariables) {
  //   const [key, defaultValue] = variable.split("=");
  //   const userValue = await promptUser(chalk.blueBright.bold(key.trim()), defaultValue.trim());
  //   envValues[key.trim()] = userValue;
  // }

  // const envContent = Object.entries(envValues)
  //   .map(([key, value]) => `${key}=${value}`)
  //   .join("\n");
  const envContent = processedLines.join("\n");

  writeFileSync(envFilePath, envContent);
  console.log(chalk.greenBright(`Created ${envFilePath} successfully!`));

};

// Helper function to update or add keys to the .env file
const updateEnvFile = (filePath, keyValue, keyType) => {
  let envContent = readFileSync(filePath, 'utf-8');

  // Format the key entry, allowing for multi-line values by wrapping the entire value in double quotes
  const keyEntry = `S2S_${keyType}_KEY="${keyValue.replace(/\n/g, '\\n')}"`;

  // Regex pattern to match lines that start with S2S_PUBLIC_KEY or S2S_PRIVATE_KEY, 
  // including multi-line values
  const regex = new RegExp(`^S2S_${keyType}_KEY="([\\s\\S]*?)"`, 'm');


  if (regex.test(envContent)) {
    // Replace the existing key if it already exists
    envContent = envContent.replace(regex, keyEntry);
  } else {
    // Append the new key entry if it doesn't exist

    envContent += `\n#-----------JWT ${keyType} KEY-----------------#`;
    envContent += `\n${keyEntry}\n`;
  }

  writeFileSync(filePath, envContent);
  console.log(chalk.blue(`Updated ${keyType} key in ${filePath}`));
};

const keygen = async (envType) => {

  const envFilePathForBackend = join(__dirname, "..", `backend/.env.${envType}`);
  const envFilePathForTasks = join(__dirname, "..", `shared/.env.${envType}`);

    // Ensure environment files exist
    if (!existsSync(envFilePathForBackend)) {
      writeFileSync(envFilePathForBackend, '');
    }
    if (!existsSync(envFilePathForTasks)) {
      writeFileSync(envFilePathForTasks, '');
    }

  const envTasksContent = readFileSync(envFilePathForTasks, "utf-8");
  
  const envBackendContent = readFileSync(envFilePathForBackend, "utf-8");
  const regexPrivate = new RegExp(`^S2S_PRIVATE_KEY="([\\s\\S]*?)"`, 'm');
  const regexPublic = new RegExp(`^S2S_PUBLIC_KEY="([\\s\\S]*?)"`, 'm');

  // prompt if env already exist to prevent overriding
  if (regexPrivate.test(envBackendContent) && regexPublic.test(envTasksContent)) {
    const shouldContinue = await promptUser(`generating new pair of keys (y/n)`, "n", false);
    if (shouldContinue.trim() == "n") {
      return;
    }
  }
  console.log('\n');

  // Generate a key pair
  const { publicKey, privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki', // Recommended for RSA public keys
      format: 'pem',
    },
    privateKeyEncoding: {
      type: 'pkcs8', // Recommended for RSA private keys
      format: 'pem',
    },
  });
  console.log(chalk.bold(`For ${envType}:\n`));
  console.log(publicKey,privateKey);

  // Update the environment files
  updateEnvFile(envFilePathForBackend, privateKey, 'PRIVATE');
  updateEnvFile(envFilePathForTasks, publicKey, 'PUBLIC');

  console.log(chalk.greenBright(`Generated new RSA key pair and updated .env.${envType} files successfully.`));
}

const main = async () => {
  const envType = process.argv[3];
  const scope = process.argv[2];
  if (!["backend", "shared", "both"].includes(scope)) {
    console.error(chalk.red.bold(`Error: `) + chalk.yellow('Please specify the scope either ') + chalk.green('"backend"') + chalk.yellow(', ') + chalk.green('"shared"') + chalk.yellow(' or ') + chalk.green('"both"') + chalk.yellow(' as an argument.'));
    process.exit(1);
  }

  if (!["development", "staging"].includes(envType)) {
    console.error(chalk.red.bold('Error: ') + chalk.yellow('Please specify environment either ') + chalk.green('"development"') + chalk.yellow(' or ') + chalk.green('"staging"') + chalk.yellow(' as an argument.'));
    process.exit(1);
  }
  if (scope == "both") {
    await createEnvFile(envType, "backend");
    console.log("\n");
    await createEnvFile(envType, "shared");
  } else {
    await createEnvFile(envType, scope);
    console.log("\n");
  }

  await keygen(envType);

  rl.close();
};

main();
