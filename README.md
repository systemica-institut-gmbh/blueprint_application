# **blueprint_application**

`blueprint_application` serves as our internal project template for developing applications. Its main feature is the integration of [`blueprint_function`](https://github.com/RRFOORG/blueprint_function/) as a submodule (`/blueprint`), which contains shared functionalities. This setup allows for seamless updates to common features by either syncing with the latest submodule changes or sticking to a specific version (commit hash), similar to package versioning.

We recommend creating projects by **forking `blueprint_application`** rather than using the "Use this template" feature. Forking enables easy updates from the upstream repository to bring in the latest changes.

What should be your motivation?

> “[...] Consistency underlies all principles. A good architecture is consistent in the sense that, given a partial knowledge of the system, one can predict the remainder.”  
> – Frederick P. Brooks, Jr., _The Design of Design: Essays from a Computer Scientist_, 2010

---

## System Overview

The system consists of four main layers:

- `/frontend` (Frontend Layer)

  - Next.js
  - Reusable Components are in `/blueprint/frontend/components`.
  - Reusable Pages are in `/blueprint/frontend/pages`.
  - Application specific Pages are inside `/frontend/pages`.
  - Application specific Components are inside `/frontend/components`.

- `/backend` (Backend, API Layer)
  - Express.js, MongoDB, Mongoose, Vault for EaaS
  - Application specific routes are inside `/backend/api/routes`.
  - Generic Features are inside `/blueprint/backend/api/routes`. Import or override them in the application specific routes.
  - Sometimes offload to the task application for heavy tasks or asynchronous processing using Service to Service (S2S) communication (Assymetric RSA Token based).
- `/tasks` (Task Application)

  - Only scheduling tasks in queues (bullmq).
  - Receives tasks using the API.
  - APIs are generally not exposed outside the container. Only internal communication is allowed.

- `/worker` (Processing Layer for Asynchronous Tasks)
  - Processes scheduled jobs.
  - No API is defined here. It only processes the tasks.

Every layer is dockerized and can be run independently. The frontend and backend layers are exposed to the outside world, while the task and worker layers are internal.

Every application generally import reusable or generic features from the `blueprint_function` (`/blueprint`). While each application can have its own specific features, inside the application itself. This way, we can keep the `blueprint_function` updated and the applications can consume the latest features.

## **Setup Instructions**

### **1. Clone the Repository**

```bash
git clone https://github.com/RRFOORG/blueprint_application.git # clone blueprint_application
cd blueprint_application
git submodule update --init --recursive # clone blueprint_function as submodule under /blueprint dir
```

### **2. Install Node Packages for all Projects**

Several folders in the project require installing Node.js dependencies. While these are primarily for local development and IDE support, the application itself is typically run in Docker containers.

**Three ways to install Node.js packages**:

1. **Manually**: Run `npm install` in each folder.
2. **Using Docker**: Start the development containers; this will install the packages automatically.
3. **Using Scripts**: Run the following script for automated installation:

   ```bash
   cd scripts
   node install-node-packages.js
   ```

### **3. Create `.env` files for `/backend` & `/shared`**

The application requires **two `.env` files** for configuration:

1. `/backend`
2. `/shared`

You can manage `.env` files manually or via scripts. There are four types of `.env` files:

- `.env.production`: For production.
- `.env.staging`: For staging.
- `.env.development`: For development.
- `.env.example`: Base skeleton for `.env` files (tracked in version control, without real values).

#### **Duplicating the example**

Simply, you can duplicate the `.env.${desired_env}.example` file and rename it to `.env.${desired_env}`. Then, fill in the actual values. For example:

```bash
cp backend/.env.development.example backend/.env.development
cp shared/.env.development.example shared/.env.development
```

#### **Using the Script to Create `.env` (unstable currently)**

Run the script to generate `.env` files:

```bash
cd scripts
node create-env.js <backend|shared|both> <development|staging>
```

**Optional Flags**:

- Add `--default` to use all default values from `.env.example`:

  ```bash
  cd scripts
  node create-env.js <backend|shared|both> <development|staging> --default
  ```

**Ideal Usage for Development**:

```bash
cd scripts
node create-env.js both development --default
```

### 4. Setting up Task Application

Task application is basically use for handling heavy tasks and scheduling them in queues such as sending emails, generating pdfs, etc.

To setup task application, run the following command:

```bash
cd scripts
node generateKeys.js
```

After which, you will get two files `private_key.pem` and `public_key.pem` in `root` directory.

Copy `public_key.pem` contents and paste it in the `shared/.env.${desired_env}` file under `S2S_PUBLIC_KEY` variables.

Copy `private_key.pem` contents and paste it in the `backend/.env.${desired_env}` file under `S2S_PRIVATE_KEY` variables.

So, simply, whoever issue the asymmetric token, will use the `S2S_PRIVATE_KEY` and whoever consumes the token to verify, will use the `S2S_PUBLIC_KEY`.

### **5. Running the Application**

#### **For Development**

The development container uses bind-mounted volumes with hot reload enabled. We can run the development container with the following commands:

```bash
# development container
npm run docker:dev
npm run docker:dev:down
npm run docker:dev:restart
npm run docker:dev:build-up # builds and starts the development container.

# staging container
npm run docker:staging
npm run docker:staging:down
npm run docker:staging:restart
npm run docker:staging:build-up # builds and starts the development container.
```

If hot reload does not work for the /backend folder (due to OS configurations), run:

```bash
cd scripts
node docker-sync-watcher.js
```

(Beware that docker-sync-watcher.js is not a daemon process, so you need to keep it running in a separate terminal. Besides, it is an overhead process, so it is recommended to use it only when hot reload does not work.)

#### **For Staging**

Run the staging container (ARM64-compatible) to test changes in the staging environment:

```bash
# staging container
npm run docker:staging # runs the staging container (up)
npm run docker:staging:down
npm run docker:staging:restart
npm run docker:staging:build-up # builds and starts the development container.
```

Or, just explicitly run the docker-compose command:

```bash
docker-compose -f docker-compose.staging.yml up --build
```

Additionally, you have to set some env variables manually in the container. You can do this by running the following command:

```bash
docker exec -it blueprint_application_backend bash
```

Replace `blueprint_application_backend` with the container name if it is different.

Then, set the env variables:

```bash
export NODE_ENV=staging
export VAULT_ADMIN_EMAIL=your_email
export VAULT_ADMIN_PASSWORD=your_password
```

**To stop the container:**

```bash
docker-compose -f docker-compose.staging.yml down
```

### **6. Common Issues**

#### **Prettier Issue**

Sometimes Prettier may not work as expected. In such cases, in VSCode, you can set the default formatter to Prettier. To do this, File -> Preferences -> Settings (Ctrl + comma) and search form formatter. Then, set the default formatter to Prettier.

If above does not work, ctrk + shift + p and search for `Format Document With...` and select `Prettier`.

## **API Documentations**

### **Swagger**

We use Swagger for API documentation. We generate swagger from definition files, those can be found in the following folders:

- `/backend/api/definitions`: Contains the definition files of `blueprint_application`'s backend.
- `/tasks/api/definitions`: Contains the definition files of task application's backend (`blueprint_application`'s).
- `/blueprint/backend/api/definitions`: Contains the definition files of `blueprint_function`'s backend.
- `/blueprint/tasks/api/definitions`: Contains the definition files of task application's backend (`blueprint_function`'s).
- `/swagger/definitions`: Contains the definition files, that has no schema. Generally for manual updation.

The main benefit of our Swagger setup is that it generates the definition files automatically from the backend routes. We directly reference zod schemas for swagger's schema. This way, the documentation is always up-to-date with the backend. We can also generate the definition files manually.

In case if any route is missing schema, CLI shows warning and generates the definition file with empty schema in `/swagger/definitions` folder, besides generating them in the actual definition file. We can manually update the schema in the corresponding definition file.

#### **Swagger CLI**

```bash
cd swagger
npm run start
```

- Option 1 (Generate Swagger Documentation):
  Generate Swagger documentation from the definition files found in the mentioned folders.

- Option 2 (Scan Routes & Generate Definitions): Scan the routes of the backend, starting from `/backend/api/routes/index.ts` and generate the definition files.

- Option 3 (Delete all Definitions): Delete all the generated definition files.

#### **Running SwaggerUI**

SwaggerUI is automatically run in the development container. You can access it at: `http://localhost:4444`. It is intentionally disabled in the staging and prod container.

## **Miscellaneous**

### **Adding the Submodule Manually**

```bash
git submodule add https://github.com/RRFOORG/blueprint_function.git ./blueprint
```

### **Updating blueprint_function to the Latest Version**

```bash
git submodule update --remote ./blueprint
```

### **Docker Commands**

Sometimes, we may need to explicitly run the `docker-compose` commands. Here are some examples:

```bash
# up with building
docker-compose -f docker-compose.dev.yml up --build

# just up without building
docker-compose -f docker-compose.dev.yml up

# up with detached mode
docker-compose -f docker-compose.dev.yml up -d

# build specific service
docker-compose -f docker-compose.dev.yml up --build backend

# to stop the container
docker-compose -f docker-compose.dev.yml down

# to stop specific service
docker-compose -f docker-compose.dev.yml down backend

# to stop and remove volumes
docker-compose -f docker-compose.dev.yml down -v

# to stop and remove images
docker-compose -f docker-compose.dev.yml down --rmi all

# to stop and remove images and volumes
docker-compose -f docker-compose.dev.yml down --rmi all -v

# to stop and remove images and volumes and networks
docker-compose -f docker-compose.dev.yml down --rmi all -v --remove-orphans
```

**If you want to use docker compose v2, just remove the hyphen in between `docker-compose`. For example:**

```bash
docker compose -f docker-compose.dev.yml up --build
```

## Data Retention Policy

Data Retention Policy in our ecosystem ensures a secure and efficient approach to data retention and deletion, balancing user control with system integrity.In our ecosystem Data Deletion Process involves in two phases.

1. **Soft Delete** :

   - **Trigger** : Initiated by the user's delete action.
   - **Recovery** : Users can restore their account within a 30-day grace period by:
     - Recovering through the dashboard.
     - Contacting customer support.
   - **Behavior** : During this period, the user's data remains in the trash and can be recovered anytime within 30 days.

2. **Hard Delete** :
   - **Trigger** : Automatic after the 30-day grace period ends.
   - **Effect** : Permanent data deletion with no backup.
   - **Responsibility** : Managed by the DevOps team.

### Extensibility

Currently, the data retention policy is implemented for the following entities:

- User
- Ticket
- Invoice

This can be extended to additional entities if required in the future.

### Notification Schedule

If a user deletes their data, it will remain in the trash for 30 days. During this period, the user can recover their data at any time. If the data is not recovered, the system will send email notifications on the following days:

- **7 Days After Soft Delete** : First email reminder sent.
- **15 Days After Soft Delete** : Second email reminder sent.
- **29 Days After Soft Delete** : Final email reminder sent.

If the user recovers their data within this period, no further email notifications will be sent.

## File Retention Policy

The data retention policy also ensures that any associated files (e.g., ticket attachments) are securely deleted during the hard delete phase.

### File Deletion

- When a Ticket or User is deleted, all associated files (e.g., ticket attachments) are removed using the `deleteFileProcessor`.
- **Implementation**: The `deleteFileProcessor` communicates with BunnyCDN API to delete files from the storage zone.

## API Testing

API testing in our ecosystem involves two phases to ensure thorough validation and maintain consistency across environments. We use **Vitest** and **Supertest** for API testing.

#### Prerequisite: Set `NODE_ENV` to `test`

Before running API tests, ensure that the `NODE_ENV` environment variable is set to `test`. This ensures that the correct configurations and test databases are loaded.

### Phase 1: Local Testing with Required Dependency Services

1. **Services Setup**:  
   All required services, such as **MongoDB**, **Redis**, and **Vault**, are dockerized. However, the tests themselves run locally.

2. **Running Tests**:  
   In our monorepo structure, we have configured testing for the following directories:

- **blueprint_application**

  - `backend`
  - `shared`

- **blueprint_function**
  - `backend`
  - `shared`

#### To run tests for individual directory,navigate to the directory and use the test command

```
cd backend
npm run test:dev
```

This will run the test for backend directory

#### If you wish to run tests across all directories concurrently from the `blueprint_application` root, use the following command

```
npm run test:dev
```

This will run the test for all the directories

3. **Visualizing Test Results**:
   To visualize test results for individual directory, navigate to the directory and use the visualization command

```
cd backend
npm run test:ui
```

This will visualize tests for backend directory

#### If you wish to visualize tests across all directories concurrently from the `blueprint_application` root, use the following command

```
cd backend
npm run test:ui
```

This will visualize tests for all directories

4. **Writing API Tests**:  
   If you wish to write API tests, follow these steps:

   - Ensure the services required for the API are up and running via Docker Compose.
   - Write your test cases using **Vitest** and **Supertest**.
   - Test cases should validate the API's behavior thoroughly, including edge cases.
   - Refer to existing test cases for structure and consistency.

   This will execute the tests locally and validate the functionality.

### Phase 2: Fully Dockerized Testing for CI Pipeline and JUnit output

1. **CI Pipeline Integration**:  
   All services, including the application and dependent systems, are completely dockerized in this phase. This ensures a consistent testing environment, especially for the Jenkins CI pipeline.

2. **Docker Isolation Testing**:  
   Tests run in complete Docker isolation to mimic the production environment closely.

3. **JUnit Output**:  
   Test results are saved as JUnit-compatible output for further processing and reporting in Jenkins.
