const fs =  require('fs');
const readline = require('readline');
const path = require('path');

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
  const envExamplePath = path.join(__dirname,'..' , `${scope}/.env.example`);
  const envFilePath = path.join(__dirname,'..', `${scope}/.env.${envType}`);
  const envExampleContent = fs.readFileSync(envExamplePath, 'utf-8');
  const envVariables = envExampleContent.split('\n').filter((line) => line && !line.startsWith('#'));

  const envValues = {};
  for (const variable of envVariables) {
    const [key, defaultValue] = variable.split('=');
    const userValue = await promptUser(key.trim(), defaultValue.trim()) ;
    envValues[key.trim()] = userValue;
  }

  const envContent = Object.entries(envValues)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  fs.writeFileSync(envFilePath, envContent);
  console.log(`Created ${envFilePath} successfully!`);
  rl.close();
};

const main = () => {
  const envType = process.argv[3];
  const scope = process.argv[2];
  if (!['development', 'staging'].includes(envType)) {
    console.error('Please specify environment either "development" or "staging" as an argument.');
    process.exit(1);
  }
  if (!['backend', 'shared'].includes(scope)) {
    console.error('Please specify the scope either "backend" or "shared" as an argument.');
    process.exit(1);
  }
  createEnvFile(envType, scope);
};

main();
