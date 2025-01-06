# Tasks

## Overview

This backend serves as tasks service, handling all API requests related to task scheduler. It is built with Node.js and Express.js, and uses bull-mq to handle queues.

## Project Structure

```plaintext
- api
    - controllers (Houses the controllers for various parts of the application, handling incoming requests and interfacing with the services)
        - scheduler
            - schedulerController.ts
        ...

    - routes (API routes)
        - scheduler (for schedule management)
            - schedulerRoutes.ts
        - index.ts (Entry point for routing configuration, exports all defined routes)

    - validation (Contains validation logic for different parts of the application, ensuring data integrity and security during input validation)
        - schedulerValidation.ts
        ...

- config (Configuration files for the application, including database connection settings and encryption configuration)
    - bullMQConfig.ts
    ...

- .env (Environment variables file)

- index.js (Entry point of the backend application, responsible for starting the server and initializing necessary configurations)

- package.json (Manifest file for Node.js projects, listing dependencies and defining scripts for managing the application)

- tsconfig.json (TypeScript configuration file defining compiler options and project settings)

```
