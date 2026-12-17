import app from "./src/app.js";
import env from "./src/config/env.js";
import connectToDB from "./src/config/db.js";

try {
  await connectToDB();
  app.listen(env.port, () => console.log(`API listening on port ${env.port}`));
} catch (error) {
  console.error("Failed to start the server:", error.message);
  process.exit(1);
}
