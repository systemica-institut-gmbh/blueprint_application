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

- **cli.ts**: Scans the routes in the API and generates simplified definition files
- **generator.ts**: Imports the definitions, generates the swagger.yml file, and automatically enhances it with proper parameter references

## How It Works

1. **Route Analysis**: The CLI analyzes routes in both the blueprint backend and the application backend.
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
5. **YAML Generation**: The generator combines all definitions into a single swagger.yml file.

## Usage

```bash
# Step 1: Generate definition files
npx ts-node cli.ts

# Step 2: Generate swagger.yml from definitions
npx ts-node generator.ts
```

## Result

The simplified approach results in:

- **More readable** definition files with less redundant code
- **Direct mapping** between schema components and OpenAPI specifications
- **Maintainable code** that's easier to understand and update
- **Properly documented** API endpoints with all necessary parameters

This ensures that API consumers have complete information about how to use each endpoint while making the codebase easier to maintain.
