# Use an appropriate Node.js base image
FROM node:22-alpine

# Set working directory
WORKDIR /usr/src/app

# Install system dependencies if needed
RUN apk update && apk add --no-cache ttf-freefont chromium

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install global dependencies and npm packages
RUN npm install -g tsconfig-paths typescript
RUN npm install

# Copy the rest of the application code
COPY . .

# Build TypeScript
RUN npm run build

# Command to run the application
CMD ["npm", "start"]
