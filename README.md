# **blueprint_application**

`blueprint_application` serves as our internal project template for developing applications. Its main feature is the integration of [`blueprint_function`](https://github.com/RRFOORG/blueprint_function/) as a submodule (`/blueprint`), which contains shared functionalities. This setup allows for seamless updates to common features by either syncing with the latest submodule changes or sticking to a specific version (commit hash), similar to package versioning.

We recommend creating projects by **forking `blueprint_application`** rather than using the "Use this template" feature. Forking enables easy updates from the upstream repository to bring in the latest changes.

What should be your motivation?

> “Blaauw and I believe that consistency underlies all principles. A good architecture is consistent in the sense that, given a partial knowledge of the system, one can predict the remainder.”  
> – Frederick P. Brooks, Jr., _The Design of Design: Essays from a Computer Scientist_, 2010

---

## **Setup Instructions**

### **Clone the Repository**

```bash
git clone https://github.com/RRFOORG/blueprint_application.git # clone blueprint_application
cd blueprint_application
git submodule update --init --recursive # clone blueprint_function as submodule under /blueprint dir
```

### **Installing Node Packages**

Several folders in the project require installing Node.js dependencies. While these are primarily for local development and IDE support, the application itself is typically run in Docker containers.

**Three ways to install Node.js packages**:

1. **Manually**: Run `npm install` in each folder.
2. **Using Docker**: Start the development containers; this will install the packages automatically.
3. **Using Scripts**: Run the following script for automated installation:

   ```bash
   cd scripts
   node install-node-packages.js
   ```

### **Creating `.env` Files**

The application requires **two `.env` files** for configuration:

1. `/backend`
2. `/shared`

You can manage `.env` files manually or via scripts. There are four types of `.env` files:

- `.env.production`: For production.
- `.env.staging`: For staging.
- `.env.development`: For development.
- `.env.example`: Base skeleton for `.env` files (tracked in version control, without real values).

#### **Using the Script to Create `.env`**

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

### **Running the Application**

#### **For Development**

The development container uses bind-mounted volumes with hot reload enabled:

```bash
docker-compose -f docker-compose.dev.yml up --build
```

If hot reload does not work for the /backend folder (due to OS configurations), run:

```bash
cd scripts
node docker-sync-watcher.js
```

To stop the container:

```bash
docker-compose -f docker-compose.dev.yml down
```

#### **For Staging**

Run the staging container (ARM64-compatible) to test changes in the staging environment:

```bash
docker-compose -f docker-compose.staging.yml up --build
```

If you face any UnixHTTPConnectionPool Read Timeout error, then run with (higher value is accepted too):

```bash
COMPOSE_HTTP_TIMEOUT=300 docker-compose -f docker-compose.staging.yml up --build
```

To stop the container:

```bash
docker-compose -f docker-compose.staging.yml down
```

### **Miscellaneous**

#### **Adding the Submodule Manually**

```bash
git submodule add https://github.com/RRFOORG/blueprint_function.git ./blueprint
```

#### **Updating blueprint_function to the Latest Version**

```bash
git submodule update --remote ./blueprint
```
