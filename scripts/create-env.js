const fs = require("fs");
const readline = require("readline");
const path = require("path");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const promptUser = (key, defaultValue) => {
  return new Promise((resolve) => {
    rl.question(`Enter value for ${key} (default: ${defaultValue}): `, (answer) => {
      resolve(answer || defaultValue);
    });
  });
};

const createEnvFile = async (envType, scope) => {
  const envFilePath = path.join(__dirname, "..", `${scope}/.env.${envType}`);

  // prompt if env already exist to prevent overriding
  if (fs.existsSync(envFilePath)) {
    const shouldContinue = await promptUser(`"${scope}/.env.${envType} already exist! Do you want to continue? (y/n)"`, "n");
    if (shouldContinue.trim() == "n") {
      rl.close();
      return;
    }
  }

  const envExamplePath = path.join(__dirname, "..", `${scope}/.env.example`);
  const envExampleContent = fs.readFileSync(envExamplePath, "utf-8");
  const envVariables = envExampleContent.split("\n").filter((line) => line && !line.startsWith("#"));

  const envValues = {};
  for (const variable of envVariables) {
    const [key, defaultValue] = variable.split("=");
    const userValue = await promptUser(key.trim(), defaultValue.trim());
    envValues[key.trim()] = userValue;
  }

  const envContent = Object.entries(envValues)
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  fs.writeFileSync(envFilePath, envContent);
  console.log(`Created ${envFilePath} successfully!`);
  rl.close();
};

const main = () => {
  const envType = process.argv[3];
  const scope = process.argv[2];
  if (!["development", "staging"].includes(envType)) {
    console.error('Please specify environment either "development" or "staging" as an argument.');
    process.exit(1);
  }
  if (!["backend", "shared", "both"].includes(scope)) {
    console.error('Please specify the scope, "backend", "shared" or "both" as an argument.');
    process.exit(1);
  }

  if (scope == "both") {
    createEnvFile(envType, "backend");
    createEnvFile(envType, "shared");
  } else {
    createEnvFile(envType, scope);
  }
};

main();
