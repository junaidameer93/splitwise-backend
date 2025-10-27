import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv"

dotenv.config({
    path: './.env'
})

const app = express();

//scocket io
const server = http.createServer(app);
export const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ["GET", "POST"]
  }
});


app.use(cors({
    origin: '*', // Allow all origins (development only)
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

// Server configuration and deployment notes
// Note: Sensitive credentials should be stored in environment variables

app.use(express.json({limit :'5mb'}));
app.use(express.urlencoded({extended:true, limit:'5mb'}));
app.use(cookieParser())
app.use(express.static("public"));

//routes
import userRouter from './routes/user.routes.js';
import groupRouter from './routes/group.routes.js';
import expenseRouter from './routes/expense.routes.js';

app.get("/api/v1/test", (req, res) => {
  console.log("Hello World from docker 222 ");
  res.send("Hello World from docker 22234");
});

app.use("/api/v1/users", userRouter);
app.use("/api/v1/groups", groupRouter);
app.use("/api/v1/expenses", expenseRouter);


app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
  
    res.status(statusCode).json({
      success: false,
      message: err.message || 'Internal Server Error',
      errors: err.errors || [],
      stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.emit("message", "welcome to myApp");

  // Listen for incoming message
 socket.on("message", (userMessage) => {
    let botReply = "Sorry, I don't understand.";

    if (userMessage.toLowerCase().includes("hello")) {
      botReply = "Hi there! How can I help you?";
    } else if (userMessage.toLowerCase().includes("time")) {
      botReply = "Current time is " + new Date().toLocaleTimeString();
    }

    socket.emit("message", botReply);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
// Server will be started from index.js
  

export { app, server }