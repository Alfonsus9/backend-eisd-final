const express = require("express");

const {
    createComment,
    getCommentsByPost,
    deleteComment,
} = require("../controllers/comment.controller");

const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.get(
    "/post/:postId",
    getCommentsByPost
);

router.post(
    "/post/:postId",
    authMiddleware,
    createComment
);

router.delete(
    "/:id",
    authMiddleware,
    deleteComment
);

module.exports = router;