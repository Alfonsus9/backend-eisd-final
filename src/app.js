const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.route");
const postRoutes = require("./routes/post.route");
const commentRoutes = require("./routes/comment.route");

const errorMiddleware = require("./middlewares/error.middleware");

const app = express();


const allowedOrigin = process.env.CLIENT_URL || "http://localhost:3000";

// CORS CONFIG (lebih aman & production ready)
app.use(
    cors({
        origin: allowedOrigin,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    })
);

app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

// error handler (harus paling bawah)
app.use(errorMiddleware);

module.exports = app;