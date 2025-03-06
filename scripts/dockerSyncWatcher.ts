const chokidar = require("chokidar");
const { exec } = require("child_process");

const containerName = "blueprint-application-dev-container-backend";
const dockerComposeFile = "../docker-compose.dev.yml";

function setupDockerSyncWatcher(): void {
  console.log("Docker containers stopping...");
  // Docker Compose Down - Stops containers
  exec(`docker compose -f ${dockerComposeFile} down`, (err: Error | null) => {
    if (err) {
      console.error(`Error stopping Docker containers: ${err}`);
      return;
    }
    console.log("Docker containers are stopped.");
    console.log("Docker containers starting again...");
    exec(
      `docker compose -f ${dockerComposeFile} up --build -d`,
      (err: Error | null) => {
        if (err) {
          console.error(`Error starting Docker containers: ${err}`);
          return;
        }
        console.log("Docker containers are running.");

        // Set up Chokidar to watch directories for changes
        const watcher = chokidar.watch(
          ["../frontend", "../backend", "../shared", "../blueprint"],
          {
            ignored: /node_modules|\.git|package-lock\.json/,
            persistent: true,
            interval: 3000, // 3 seconds
          }
        );

        // Define action on file change
        watcher.on("change", (path: string) => {
          console.log(`File changed: ${path}`);

          // Signal the Docker container to handle the change
          exec(
            `docker exec ${containerName} pgrep -f "node" | xargs -I {} docker exec ${containerName} kill -SIGUSR1 {}`,
            (err: Error | null) => {
              if (err) {
                console.error(`Error sending signal: ${err}`);
                return;
              }
              console.log("Signal sent to backend container.");
            }
          );
        });
        console.log("Watching for file changes...");
      }
    );
  });
}

export default setupDockerSyncWatcher;
