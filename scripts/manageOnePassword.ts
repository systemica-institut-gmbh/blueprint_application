// import * as fs from "fs";
import fs from "fs";
import inquirer from "inquirer";
import {
  createClient,
  ItemCategory,
  ItemFieldType,
  Client,
} from "@1password/sdk";

const sensitiveEnv = JSON.parse(fs.readFileSync("sensitiveEnv.json", "utf-8"));
const serviceToken = process.env.ONE_PASSWORD_SERVICE_TOKEN;

/**
 * Initializes a 1Password client instance with a service token.
 *
 * @returns {Promise<Client>} A promise that resolves to a 1Password client instance.
 * @throws {Error} If the service token is not set.
 */
export async function initOnePasswordClient(): Promise<Client> {
  if (!serviceToken) {
    throw new Error("one password service token is not set.");
  }

  return createClient({
    auth: serviceToken,
    integrationName: "My 1Password Integration",
    integrationVersion: "v1.0.0",
  });
}

/**
 * Initializes the vault ID by fetching the first vault from the list of all vaults
 * using the 1Password client instance.
 *
 * @returns {Promise<string>} A promise that resolves to the ID of the first vault
 *   found in the list of all vaults.
 *
 * @throws {Error} If the vault is not found.
 */
async function initializeVaultId(): Promise<string> {
  const client = await initOnePasswordClient();
  const vaults = await client.vaults.listAll();
  let vaultId: string | null = null;

  for await (const vault of vaults) {
    vaultId = vault.id;
    break;
  }
  if (!vaultId) {
    throw new Error("Vault not found");
  }

  return vaultId;
}

/**
 * Fetches sensitive environment variables from 1Password vault.
 *
 * @param {Client} client - 1Password client instance
 *
 * @returns {Promise<Record<string, string | null>>} A promise that resolves to an object containing the sensitive environment
 *   variables as key-value pairs. The keys are the sensitive environment variable
 *   names, and the values are the corresponding values from 1Password vault.
 *
 * @throws {Error} If the vault is not found.
 */
export async function fetchSensitiveCredentialsFromOnePassword(
  client: Client
): Promise<Record<string, string | null>> {
  const vaultId = await initializeVaultId();
  const items = await client.items.listAll(vaultId);
  let credentials: Record<string, string | null> = {};

  // Convert wildcard entries to regex patterns
  const regexPatterns = sensitiveEnv.title.map((title: string) =>
    title.includes("*") ? new RegExp(`^${title.replace(/\*/g, ".*")}$`) : title
  );

  for await (const item of items) {
    let retrievedItem = await client.items.get(item.vaultId, item.id);

    // Extract title
    const title = retrievedItem.title;

    // Extract credential value
    const credentialField = retrievedItem.fields.find(
      (field) => field.id === "credential"
    );
    const credentialValue = credentialField ? credentialField.value : null;

    // Check if the title matches any exact or regex-based pattern
    if (
      regexPatterns.some((pattern: string | RegExp) =>
        typeof pattern === "string" ? pattern === title : pattern.test(title)
      )
    ) {
      credentials[title] = credentialValue;
    }
  }

  return credentials;
}

// Function for managing sensitive environment variables
export async function manageOnePasswordSensitiveEnv(
  client: Client
): Promise<void> {
  // initialize one password client and get the vault it
  const vaultId = await initializeVaultId();

  // ask the user what they want to do
  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "What would you like to do?",
      choices: [
        "Add New Env Variable",
        "Edit Env Variable",
        "Remove Env Variable",
      ],
    },
  ]);
  //   console.log("the action was",action);

  //  Perform the corresponding action
  if (action === "Add New Env Variable") {
    await addEnvVariableToOnePassword(client, vaultId);
  } else if (action === "Edit Env Variable") {
    await editEnvVariableInOnePassword(client, vaultId);
  } else if (action === "Remove Env Variable") {
    await removeEnvVariableFromOnePassword(client, vaultId);
  }
}

// Function to add a new variable
async function addEnvVariableToOnePassword(
  client: Client,
  vaultId: string
): Promise<void> {
  // Fetch all items from the vault
  const response = await client.items.listAll(vaultId);
  // const items = response.elements || [];

  // Convert SdkIterable to an array
  const items = [];
  for await (const item of response) {
    items.push(item);
  }

  const availableKeys = items.map((item) => item.title);

  // Display the available keys to the user
  if (availableKeys.length > 0) {
    console.log("Available Environment Keys:");
    availableKeys.forEach((key, index) => {
      console.log(`${index + 1}. ${key}`);
    });
  }

  const { title, value } = await inquirer.prompt([
    {
      type: "input",
      name: "title",
      message: "Enter the new env name:",
    },
    {
      type: "input",
      name: "value",
      message: "Enter the new env value:",
    },
  ]);
  const sectionId = "custom_env_section";

  await client.items.create({
    title,
    category: ItemCategory.ApiCredentials,
    vaultId,
    sections: [
      {
        id: sectionId,
        title: "Environment Variables",
      },
    ],
    fields: [
      {
        id: "credential",
        title: title,
        fieldType: ItemFieldType.Text,
        value: value,
        sectionId: sectionId,
      },
    ],
  });

  console.log(`Variable '${title}' added successfully!`);
}

// Function to edit an existing variable
async function editEnvVariableInOnePassword(
  client: Client,
  vaultId: string
): Promise<void> {
  // Fetch all items from the vault
  const response = await client.items.listAll(vaultId);
  // const items = response.elements || [];

  // Convert SdkIterable to an array
  const items = [];
  for await (const item of response) {
    items.push(item);
  }

  const availableKeys = items.map((item) => item.title);

  if (availableKeys.length === 0) {
    console.log("No environment variables found in the vault.");
    return;
  }

  // Display available environment variables
  console.log("Available Environment Keys:");
  availableKeys.forEach((key, index) => console.log(`${index + 1}. ${key}`));

  // Prompt the user to select a variable to edit
  const { selectedKey } = await inquirer.prompt([
    {
      type: "list",
      name: "selectedKey",
      message: "Select the variable to edit:",
      choices: availableKeys,
    },
  ]);

  // Find the selected item
  const selectedItem = items.find((item) => item.title === selectedKey);
  if (!selectedItem) {
    console.log(`Key '${selectedKey}' not found.`);
    return;
  }

  // Fetch full item details
  const retrievedItem = await client.items.get(vaultId, selectedItem.id);

  // Find the correct field (1Password may store it in a different field structure)
  let fieldToUpdate = retrievedItem.fields.find(
    (f) => f.id === "credential" || f.sectionId
  );

  if (!fieldToUpdate) {
    console.log(`No editable field found for '${selectedKey}'.`);
    return;
  }

  console.log(
    `Current value of '${selectedKey}': ${fieldToUpdate.value || "No value set"}`
  );

  // Prompt user for new value
  const { newValue } = await inquirer.prompt([
    {
      type: "input",
      name: "newValue",
      message: `Enter the new value for '${selectedKey}':`,
    },
  ]);

  // Create updated item
  const updatedItem = {
    ...retrievedItem,
    fields: retrievedItem.fields.map((f) =>
      f.id === fieldToUpdate.id ? { ...f, value: newValue } : f
    ),
  };

  // Update the item in 1Password
  await client.items.put(updatedItem);

  console.log(`Variable '${selectedKey}' updated successfully!`);
}

// Function to remove a variable
async function removeEnvVariableFromOnePassword(
  client: Client,
  vaultId: string
): Promise<void> {
  const response = await client.items.listAll(vaultId);
  // console.log(response);
  const items = [];
  for await (const item of response) {
    items.push(item);
  }

  if (items.length === 0) {
    console.log("No variables found in this vault.");
    return;
  }

  const { itemId } = await inquirer.prompt([
    {
      type: "list",
      name: "itemId",
      message: "Select the variable to remove:",
      choices: items.map((item) => ({
        name: item.title,
        value: item.id,
      })),
    },
  ]);

  console.log("Selected item ID:", itemId);

  await client.items.delete(vaultId, itemId);
  console.log(` Variable removed successfully!`);
}

async function output() {
  const client = await initOnePasswordClient();
  // const res = await fetchSensitiveCredentialsFromOnePassword(client);
  manageOnePasswordSensitiveEnv(client);
}
// output();
