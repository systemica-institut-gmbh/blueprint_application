# Swagger Documentation Generator

This directory contains tools to generate Swagger/OpenAPI documentation for the Blueprint Application API.

## Issues and Fixes

### Issue: Overcomplicated Definition Generation

The original implementation used a complex approach to generate definition files, which made them difficult to understand and maintain. It also created redundant code that didn't leverage the schema structure directly.

### Solution

We implemented a simplified direct approach:

1. **Direct Schema Extraction**: The definition files now directly extract `body`, `query`, and `params` from the schemas without complex intermediate processing.

2. **Clean Path Registration**: Each endpoint registration is now much cleaner, directly mapping schema components to the appropriate request parts.

## Components

- **cli.ts**: A unified CLI that provides options to generate definitions, OpenAPI documentation, or both
- **definitionGenerator.ts**: Scans the routes in the API and generates simplified definition files
- **openApiGenerator.ts**: Imports the definitions, generates the swagger.yml file, and automatically enhances it with proper parameter references
- **definitionUtils.ts**: Common utilities for creating request objects and responses

## How It Works

1. **Route Analysis**: The definition generator analyzes routes in both the blueprint backend and the application backend.
2. **Schema Extraction**: For each route, it extracts validation schemas from middleware (validateRequest).
3. **Direct Schema Mapping**: The schema structure is expected to be:
   ```typescript
   z.object({
     body: z.object({ ... }),   // For POST/PUT/PATCH request bodies
     params: z.object({ ... }), // For path parameters
     query: z.object({ ... })   // For query parameters
   })
   ```
4. **Simplified Definition Generation**: One file per entity is generated with all schemas and routes using a direct approach.
5. **YAML Generation**: The OpenAPI generator combines all definitions into a single swagger.yml file.

## Usage

Run the unified CLI and select your desired operation:

```bash
# Run the unified CLI interface
npm start

# Or directly with ts-node
npx ts-node cli.ts
```

The CLI offers the following options:

1. **Generate entity definitions from routes**: Creates or updates definition files for each entity
2. **Generate OpenAPI document**: Creates the OpenAPI YAML documentation from existing definitions
3. **Run both operations**: Generates definitions and then creates the OpenAPI document
4. **Exit**: Exits the CLI

You can also run the individual tools directly:

```bash
# Generate definition files only
npx ts-node definitionGenerator.ts

# Generate swagger.yml from definitions only
npx ts-node openApiGenerator.ts
```

## Result

The simplified approach results in:

- **More readable** definition files with less redundant code
- **Direct mapping** between schema components and OpenAPI specifications
- **Maintainable code** that's easier to understand and update
- **Properly documented** API endpoints with all necessary parameters
- **Unified CLI** for a streamlined developer experience

This ensures that API consumers have complete information about how to use each endpoint while making the codebase easier to maintain.
