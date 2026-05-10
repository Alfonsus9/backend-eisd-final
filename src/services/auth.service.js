const prisma = require("../prisma/client");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const AppError = require("../utils/appError");

const registerService = async (
    username,
    email,
    password
) => {

    const existingUser =
        await prisma.user.findUnique({
            where: {
                email,
            },
        });

    if (existingUser) {
        throw new AppError(
            "Email already registered",
            400
        );
    }

    const hashedPassword =
        await bcrypt.hash(password, 10);

    await prisma.user.create({
        data: {
            username,
            email,
            password: hashedPassword,
        },
    });

    return null;
};

const loginService = async (
    email,
    password
) => {

    const user =
        await prisma.user.findUnique({
            where: {
                email,
            },
        });

    if (!user) {
        throw new AppError(
            "User not found",
            404
        );
    }

    const isMatch =
        await bcrypt.compare(
            password,
            user.password
        );

    if (!isMatch) {
        throw new AppError(
            "Wrong password",
            401
        );
    }

    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    return token;
};

module.exports = {
    registerService,
    loginService,
};