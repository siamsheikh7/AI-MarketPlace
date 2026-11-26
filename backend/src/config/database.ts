
import mongoose from "mongoose";

const connectDatabase = async (): Promise<void> => {
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing");
  }

  try {
    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 10000,
    });

    console.log("================================");
    console.log("MONGODB CONNECTED SUCCESSFULLY");
    console.log(`Database: ${mongoose.connection.name}`);
    console.log("================================");
  } catch (error: any) {
    console.error("\n========== MONGODB ERROR ==========");
    console.error("Error:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error("\nServer:", address);
        console.error("Server Type:", server.type);
        console.error(
          "Server Error:",
          server.error?.message || "No detailed error available"
        );
      }
    }

    console.error("===================================\n");
    throw error;
  }
};

export default connectDatabase;
