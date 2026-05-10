const prisma = require("../prisma/client");

const AppError = require("../utils/appError");

const createCommentService = async (
    postId,
    content,
    userId
) => {

    if (!content) {
        throw new AppError(
            "Content is required",
            400
        );
    }

    const post = await prisma.post.findUnique({
        where: {
            id: Number(postId),
        },
    });

    if (!post) {
        throw new AppError(
            "Post not found",
            404
        );
    }

    const comment =
        await prisma.comment.create({
            data: {
                content,
                postId: Number(postId),
                userId,
            },

            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                    },
                },
            },
        });

    return comment;
};

const getCommentsByPostService =
    async (postId) => {

        const post =
            await prisma.post.findUnique({
                where: {
                    id: Number(postId),
                },
            });

        if (!post) {
            throw new AppError(
                "Post not found",
                404
            );
        }

        const comments =
            await prisma.comment.findMany({
                where: {
                    postId: Number(postId),
                },

                include: {
                    user: {
                        select: {
                            id: true,
                            username: true,
                        },
                    },
                },

                orderBy: {
                    createdAt: "desc",
                },
            });

        return comments;
    };
    
const deleteCommentService = async (
    commentId,
    userId
) => {

    const comment =
        await prisma.comment.findUnique({
            where: {
                id: Number(commentId),
            },
        });

    if (!comment) {
        throw new AppError(
            "Comment not found",
            404
        );
    }

    if (comment.userId !== userId) {
        throw new AppError(
            "Unauthorized",
            403
        );
    }

    await prisma.comment.delete({
        where: {
            id: Number(commentId),
        },
    });
};

module.exports = {
    createCommentService,
    getCommentsByPostService,
    deleteCommentService,
};