const prisma = require("../prisma/client");
const AppError = require("../utils/appError");

const createPostService = async (title, content, userId) => {
    if (!title || !content) {
        throw new AppError("Title and content are required", 400);
    }

    const post = await prisma.post.create({
        data: {
            title,
            content,
            userId,
        },
    });

    return post;
};

const getPostsService = async () => {
    const posts = await prisma.post.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    username: true,
                    email: true,
                },
            },
            comments: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return posts;
};

const getPostsByUserIdService = async (userId) => {
    const posts = await prisma.post.findMany({
        where: {
            userId: userId,
        },
        include: {
            user: {
                select: {
                    id: true,
                    username: true,
                    email: true,
                },
            },
            comments: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return posts;
};

const deletePostService = async (postId, userId) => {
    const post = await prisma.post.findUnique({
        where: {
            id: Number(postId),
        },
    });

    if (!post) {
        throw new AppError("Post not found", 404);
    }

    if (post.userId !== userId) {
        throw new AppError("Unauthorized", 403);
    }

    await prisma.post.delete({
        where: {
            id: Number(postId),
        },
    });
};

const getPostByIdService = async (id) => {
    const post = await prisma.post.findUnique({
        where: {
            id: Number(id),
        },
        include: {
            user: true,
            comments: {
                include: {
                    user: true,
                },
            },
        },
    });

    if (!post) {
        throw new AppError("Post not found", 404);
    }

    return post;
};

module.exports = {
    createPostService,
    getPostsService,
    getPostsByUserIdService,
    deletePostService,
    getPostByIdService,
};