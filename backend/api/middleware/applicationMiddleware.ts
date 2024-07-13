// import authMiddleware from "./authMiddleware"; // Example import of blueprint authentication middleware
// Import other blueprint middleware as needed

// Example: If you created any custom middleware, you can add them here
// import customMiddleware from "./customMiddleware";

/**
 * Aggregates all middleware functions for the application.
 * You can add your custom middleware here.
 * Override blueprint middleware like `authMiddleware` if necessary.
 */
const middlewares = {
  // authMiddleware: authMiddleware, // Blueprint authentication middleware
  // Override with custom middleware if needed
  // authMiddleware: customMiddleware,
  // Add other middleware imports here
};

export default middlewares;
