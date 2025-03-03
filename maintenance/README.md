# Frontend

## Overview

This frontend application is built with Next.js and integrates TailwindCSS for styling. It provides a structured layout for components, constants, pages, and styles, ensuring a modular and maintainable codebase.

## Project Structure

```plaintext
- components
    - Contains reusable UI components that can be easily imported and used across the application. Each component is self-contained, including its logic, styles, and tests (if applicable).
    - autoComplete: Handles autocomplete functionality for input fields, providing suggestions as the user types.
    - button: Customizable button components with different styles and states (e.g., primary, secondary, disabled).
    - checkBox: Custom checkbox components with configurable styles and states.
    - dropdown: Reusable dropdown components for selecting options from a list.
    - fileUpload: Handles file uploads, including drag-and-drop functionality and file validation.
    - textInput: Custom input components for text fields with support for different sizes and styles.
    ...

- constants
    - Contains configuration constants that can be used throughout the application, making it easy to manage and update values.
    - colorCodes.ts: Defines theme color codes (e.g., primary, secondary), integrated with TailwindCSS for consistent styling.
    - fontSizes.ts: Specifies font sizes, extending TailwindCSS's default font size utilities.
    - inputSizes.ts: Configures input field sizes and styles, allowing for different types of input fields (e.g., outlined, filled).

- pages
    - This directory maps directly to the application’s routes. Each file represents a page in the application, which Next.js automatically routes based on the file name.
    - _app.tsx: Custom App component that initializes pages with global settings, such as global state management and CSS imports.
    - _document.tsx: Custom Document component that handles server-side rendering configurations and HTML structure.
    - _error.tsx: Custom error page that displays error messages for different HTTP status codes (e.g., 404, 500).
    - index.tsx: The main entry file when the application starts, representing the home page.

- public
    - Contains static assets that are publicly accessible, such as images, fonts, and other resources.
    - logo files: Directory for storing logo files, ensuring easy access and consistency across the application.

- services
    - Manages the business logic and API interactions, abstracting complex operations from the components.
    - auth
        - authService.ts: Handles authentication-related logic, such as login, registration, and token management.
    - user
        - userService.ts: Manages user-specific operations, such as fetching user profiles and updating user data.

- styles
    - Contains global and custom styles for the application, extending and customizing TailwindCSS as needed.
    - custom.css: Custom styles that extend or override TailwindCSS utilities, providing additional styling options.
    - global.css: Global styles for the application, including TailwindCSS imports and font integrations. It also sets up basic body styles and other global settings.

- utils
    - Contains utility functions and configurations that are used throughout the application to simplify common tasks.
    - axiosInstance.ts: Configures an Axios instance for making HTTP requests with predefined settings, such as base URLs and headers.
    - errorResponseApiHandler.tsx: Handles API error responses, providing a consistent way to manage and display errors across the application.

- .env
    - Environment variables file that stores sensitive configuration settings, such as API keys and database connection strings. This file is not committed to version control for security reasons.

- package.json
    - Manifest file for the project, listing dependencies, scripts, and metadata like the project name, version, and author information. It also defines scripts for running, building, and testing the application.

- tsconfig.json
    - TypeScript configuration file that defines compiler options and project settings, such as module resolution, path aliases, and type checking rules.

```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.
