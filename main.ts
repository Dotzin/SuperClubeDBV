import App from "./src/app";

App.init().catch((error) => {
  console.error("Failed to start application:", error);
  process.exit(1);
});