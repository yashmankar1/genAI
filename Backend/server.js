require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/datanase");
const invokeGeminiAi = require("./src/services/ai.service");

async function startServer() {
  try {
    invokeGeminiAi();
    await connectDB();

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  } catch (err) {
    console.log("Failed to start the server", err);
    process.exit(1);
  }
}

startServer();
