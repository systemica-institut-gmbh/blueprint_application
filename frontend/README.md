# Frontend

## Overview

This frontend application is built with Next.js and integrates TailwindCSS for styling. It provides a structured layout for components, constants, pages, and styles, ensuring a modular and maintainable codebase. It uses blueprint as submodule and their all components.

## Project Structure

```plaintext
- components
    - Contains reusable UI components that can be easily imported and used across the application. Each component is self-contained, including its logic, styles, and tests (if applicable).
    - autoComplete
    - button
    - checkBox
    - dropdown
    - fileUpload
    - textInput
    ...

- constants
    - Contains configuration constants that can be used throughout the application, making it easy to manage and update values. It exports all Blueprint submodule constants, and you can add or replace them by using the same key and value.
    - colorCodes.ts: Defines theme color codes (e.g., primary, secondary), integrated with TailwindCSS for consistent styling.
    - fontSizes.ts: Specifies font sizes, extending TailwindCSS's default font size utilities.
    - inputSizes.ts: Configures input field sizes and styles, allowing for different types of input fields (e.g., outlined, filled).

- context
    - Contains React context files for managing global state in different parts of the application.
    - auth.context.tsx: Manages authentication-related state.
    - cms.context.tsx: Manages state for the content management system.
    - header.context.tsx: Manages header-related state, such as navigation and user info.

- pages
    - This directory maps directly to the application’s routes. Each file represents a page in the application, which Next.js automatically routes based on the file name.
    - app
        - cms: Handles all content management pages.
        - dashboard: Manages the user dashboard.
        - userSettings: Manages user settings pages, such as account details and security options.
        - logout.tsx: Handles user logout functionality.
    - resetPassword: Manages password reset pages.
    - _app.tsx: Custom App component that initializes pages with global settings, such as global state management and CSS imports.
    - _document.tsx: Custom Document component that handles server-side rendering configurations and HTML structure.
    - _error.tsx: Custom error page that displays error messages for different HTTP status codes (e.g., 404, 500).
    - index.tsx: The main entry file when the application starts, representing the home page.

- public
    - Contains static assets that are publicly accessible, such as images, fonts, and other resources.
    - logo files: Directory for storing logo files, ensuring easy access and consistency across the application.

- services
    - Manages the business logic and API interactions, abstracting complex operations from the components.
    - cms
        - cmsService.ts: Handles interactions with the CMS-related API endpoints and provides data to the components.

- styles
    - Contains global and custom styles for the application, extending and customizing TailwindCSS as needed.
    - custom.css: Custom styles that extend or override TailwindCSS utilities, providing additional styling options.
    - global.css: Global styles with TailwindCSS and font integration, including basic body styles.

- views
    - Contains view components that represent specific UI elements and layouts within the application.
    - cms
        - kit.tsx: Manages the CMS kit view.
        - list.tsx: Manages the CMS list view.
        ...
    - userSettings
        - changeLogin.tsx: Manages the user login change view.
        - twoFA.tsx: Manages the two-factor authentication view.
        - kontakDaten.tsx: Manages the user contact data view.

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
