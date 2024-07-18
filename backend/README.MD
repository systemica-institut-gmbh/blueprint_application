# Backend

## Overview

This backend serves as the core of the application, handling all API requests, business logic, and interactions with the database. It is built with Node.js and Express.js, and uses MongoDB for data storage.

## Project Structure

```plaintext
- api
    - constants (Contains constant values used throughout the API, such as success/error messages)
        - messages.ts
        ...

    - controllers (Houses the controllers for various parts of the application, handling incoming requests and interfacing with the services)
        - auth
            - authController.ts
            - passwordController.ts
            - totpController.ts
        - cms
            - cmsController.ts
        - user
            - userController.ts
        ...

    - interfaces (Defines TypeScript interfaces for type safety across different parts of the application)
        - authInterface.ts
        - cmsInterface.ts
        - smtpTypeInterface.ts
        - userInterface.ts
        ...

    - middleware (Contains Express middleware functions for handling authentication, logging, rate limiting, and other request processing tasks)
        - authMiddleware.ts
        - loggingMiddleware.ts
        - rateLimiterMiddleware.ts
        ...

    - models (Defines Mongoose models that represent the structure of data stored in the MongoDB database)
        - cmsModel.ts
        - kitModel.ts
        - resetPasswordModel.ts
        - roleModel.ts
        - userDetailsModel.ts
        - userModel.ts
        ...

    - processors (Reusable processors implementing common functionalities)
        - authProcessor (for authentication, password management, and TOTP (Time-based One-Time Password) handling)
            - authenticationProcessor.ts
            - passwordProcessor.ts
            - totpProcessor.ts

        - fileUploadProcessor (Manages file upload functionalities)
            - fileUploadProcessor.ts

        - logProcessor (Handles logging functionalities, including request/response logging and error handling)
            - loggingProcessor.ts

        - paymentProcessor (Manages payment processing logic)
            - paymentProcessor.ts

        - pdfProcessor (Handles PDF generation and processing, including template management and PDF merging)
            - templates
                - components
                    - fonts
                    - images
                    - footer.html
                    - header.html
                    - logo.html
                    - style.css
                - pdf
                    - clientInvoice.html
                    - userInvoice.html
                - base.html
            - pdfProcessor.ts

        - smtpProcessor (Manages email sending functionalities, including email template management and message processing)
            - templates
                - components
                    - images
                        - logo.svg
                    - closing.html
                    - footer.html
                    - greeting.html
                    - header.html
                - emails
                    - forgotPassword.html
                    - passwordReset.html
                    - ticketConfirmation.html
                    - ticketCreated.html
                    - welcomeUser.html
                - base.html
            - messageProcessor.ts
            - smtpProcessor.ts

        - ticketProcessor (Handles ticketing system functionalities, including contact form submissions and ticket management)
            - ticketProcessor.ts

        - applicationProcessor (Handles all application processors in single directory such as dashboard, patients...)

    - routes (API routes)
        - auth (for authentication, including password management and TOTP configuration)
            - password
                - passwordRoutes.ts
            - totp
                - totpRoutes.ts
            - authRoutes.ts
        - cms (for the Content Management System (CMS))
            - cmsRoutes.ts
        - user (for user management)
            - userRoutes.ts
        - index.ts (Entry point for routing configuration, exports all defined routes)

    - services (Contains services responsible for business logic)
        - auth (related to authentication, password management, and TOTP)
            - passwordService.ts
            - totpService.ts
        - cms (related to the Content Management System (CMS), including CRUD operations and data retrieval)
            - deleteService.ts
            - getService.ts
            - saveService.ts
        - common (Contains common services used across different parts of the application)
            - fileService.ts
        - user (related to user management and user-specific functionalities)
            - userService.ts

    - utils (Utility functions used throughout the application for tasks)
        - baseUrl.ts
        - createRobotsTxt.ts
        - createSitemap.ts
        - formatDate.ts
        - jwtUtils.ts
        - responseHandler.ts
        ...

    - validation (Contains validation logic for different parts of the application, ensuring data integrity and security during input validation)
        - authValidation.ts
        - cmsValidation.ts
        - passwordValidation.ts
        - userValidation.ts
        ...

- config (Configuration files for the application, including database connection settings and encryption configuration)
    - databaseConfig.ts
    - encryptionConfig.ts
    ...

- logs (Directory for storing log files generated by the application)

- seeders (Scripts for seeding the database with initial data, including administrator accounts, homepage content, and roles)
    - seedAdminUser.ts
    - seedHomePage.ts
    - seedRoles.ts
    - seedSuperAdminUser.ts
    ...

- .env (Environment variables file)

- index.js (Entry point of the backend application, responsible for starting the server and initializing necessary configurations)

- package.json (Manifest file for Node.js projects, listing dependencies and defining scripts for managing the application)

- tsconfig.json (TypeScript configuration file defining compiler options and project settings)

```
