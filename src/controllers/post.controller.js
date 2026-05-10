const {
    createPostService,
    getPostsService,
    deletePostService,
    getPostsByUserIdService,
    getPostByIdService
} = require("../services/post.service");

const createPost = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        const post = await createPostService(
            title,
            content,
            req.user.id
        );

        res.status(201).json({
            success: true,
            message: "Post created",
            data: post,
        });
    } catch (error) {
        next(error);
    }
};

const getPosts = async (req, res, next) => {
    try {
        const posts = await getPostsService();

        res.status(200).json({
            success: true,
            data: posts,
        });
    } catch (error) {
        next(error);
    }
};

const getMyPosts = async (req, res, next) => {
    try {
        const posts = await getPostsByUserIdService(req.user.id);

        res.status(200).json({
            success: true,
            data: posts,
        });
    } catch (error) {
        next(error);
    }
};

const deletePost = async (req, res, next) => {
    try {
        await deletePostService(req.params.id, req.user.id);

        res.status(200).json({
            success: true,
            message: "Post deleted",
        });
    } catch (error) {
        next(error);
    }
};

const getPostById = async (req, res, next) => {
    try {
        const post = await getPostByIdService(req.params.id);

        res.status(200).json({
            success: true,
            data: post,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createPost,
    getPosts,
    getMyPosts,
    deletePost,
    getPostById,
};