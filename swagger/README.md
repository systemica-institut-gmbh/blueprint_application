# Swagger Documentation Generator

This directory contains tools to generate Swagger/OpenAPI documentation for the Blueprint Application API.

## Issues and Fixes

### Issue: Missing Request Parameters in API Documentation

The original implementation generated well-defined schemas in the `components.schemas` section but didn't properly link these schemas to the API routes in the `paths` section. This resulted in API endpoints lacking proper request parameter documentation.

### Solution

We implemented a streamlined two-part solution:

1. **Generate Definitions**: The original code (cli.ts) properly scans routes, analyzes controllers, and generates schema definitions with `registerSchema`.

2. **Post-Process Swagger YAML**: The generator.ts file now automatically fixes the paths by:
   - Scanning the generated swagger.yml file
   - Using advanced matching rules to find appropriate schemas for each endpoint
   - Adding proper references to request bodies for POST/PUT/PATCH endpoints
   - Extracting individual parameters from query and path parameter schemas
   - Updating the path operations accordingly

## Components

- **cli.ts**: Scans the routes in the API and generates definition files
- **generator.ts**: Imports the definitions, generates the swagger.yml file, and automatically enhances it with proper parameter references
- **fix-swagger.ts**: (No longer needed) This functionality is now integrated into generator.ts

## How It Works

1. **Route Analysis**: The CLI analyzes routes in both the blueprint backend and the application backend.
2. **Schema Extraction**: For each route, it extracts validation schemas from middleware (validateRequest).
3. **Definition Generation**: One file per entity is generated with all schemas and routes.
4. **YAML Generation**: The generator combines all definitions into a single swagger.yml file.
5. **Parameter Linking**: The generator automatically enhances the YAML by linking parameters to schemas.

## Usage

```bash
# Step 1: Generate definition files
npx ts-node cli.ts

# Step 2: Generate swagger.yml from definitions and automatically fix parameter references
npx ts-node generator.ts
```

## Result

The final swagger.yml file has proper documentation for:

- Request bodies for POST/PUT/PATCH endpoints
- Path parameters with correct names and schemas
- Query parameters with proper type definitions

This ensures that API consumers have complete information about how to use each endpoint.
