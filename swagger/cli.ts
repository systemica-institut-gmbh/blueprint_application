import inquirer from 'inquirer';
import { generateEntityDefinitions, analyzeRoutes } from './generator_v2';

const main = async () => {
  const choices = [
    { name: 'Append new schema found', value: 'append' },
    { name: 'Rerun creation of definitions', value: 'rerun' },
    { name: 'Delete new schema found', value: 'delete' },
  ];

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'Choose an action:',
      choices,
    },
  ]);

  switch (action) {
    case 'append':
      // Logic to append new schema
      console.log('Appending new schema...');
      // Call the appropriate function from generator_v3.ts
      break;

    case 'rerun':
      // Logic to rerun creation of definitions
      console.log('Rerunning creation of definitions...');
      const routeFilePath = './backend/api/routes/index.ts'; // Adjust path as necessary
      const routes = analyzeRoutes('/api', routeFilePath);
      // Further processing...
      break;

    case 'delete':
      // Logic to delete new schema
      console.log('Deleting new schema...');
      // Call the appropriate function from generator_v3.ts
      break;

    default:
      console.log('Invalid action selected.');
  }
};

main().catch((error) => {
  console.error('Error:', error);
});