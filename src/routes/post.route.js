const express = require("express");

const {
    createPost,
    getPosts,
    deletePost,
    getMyPosts,
    getPostById
} = require("../controllers/post.controller");

const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", getPosts);

router.get("/my-posts", authMiddleware, getMyPosts);

router.post("/", authMiddleware, createPost);

router.delete("/:id", authMiddleware, deletePost);

router.get("/:id", getPostById);

module.exports = router;