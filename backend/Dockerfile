# Use the latest Node.js LTS version with Alpine Linux
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /usr/src/app

# Install OS dependencies
RUN apk update && \
    apk add --no-cache ttf-freefont chromium

# Set environment variable for Chromium path
ENV CHROMIUM_PATH /usr/bin/chromium-browser

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Build the application
RUN npm run build

# Expose port on which your Node.js application will run
EXPOSE 4000

# Command to run your Node.js application
CMD ["npm", "start"]
