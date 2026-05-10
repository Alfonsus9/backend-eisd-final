const {
    createCommentService,
    getCommentsByPostService,
    deleteCommentService,
} = require("../services/comment.service");

const createComment = async (
    req,
    res,
    next
) => {

    try {

        const comment =
            await createCommentService(
                req.params.postId,
                req.body.content,
                req.user.id
            );

        res.status(201).json({
            success: true,
            message: "Comment created",
            data: comment,
        });

    } catch (error) {
        next(error);
    }
};

const getCommentsByPost = async (
    req,
    res,
    next
) => {

    try {

        const comments =
            await getCommentsByPostService(
                req.params.postId
            );

        res.status(200).json({
            success: true,
            data: comments,
        });

    } catch (error) {
        next(error);
    }
};

const deleteComment = async (
    req,
    res,
    next
) => {

    try {

        await deleteCommentService(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: "Comment deleted",
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createComment,
    getCommentsByPost,
    deleteComment,
};