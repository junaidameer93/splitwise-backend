import connectDB from './db/index.js';
import { app, server } from "./app.js";
import dotenv from "dotenv"

dotenv.config({
    path: './.env'
})

// Connect to MongoDB
const PORT = process.env.PORT || 4000;
connectDB()
.then(async () => {
  server.listen(PORT, () => {
    console.log(`⚙️ Server is running at port : ${PORT}`);
  })
}).catch(async (err) => {
  console.log("MONGO db connection failed !!! ", err);
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});
