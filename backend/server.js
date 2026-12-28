import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, (error) => {
    if (error) {
      console.error(`Server failed to start: ${error.message}`);
      process.exit(1);
    }

    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();