const {
    registerService,
    loginService,
} = require("../services/auth.service");

const register = async (
    req,
    res,
    next
) => {
    try {
        const { username, email, password } =
            req.body;

        const user = await registerService(
            username,
            email,
            password
        );

        res.status(201).json({
            success: true,
            message: "Register success",
            data: null,
        });
    } catch (error) {
        next(error);
    }
};

const login = async (
    req,
    res,
    next
) => {
    try {
        const { email, password } = req.body;

        const token = await loginService(
            email,
            password
        );

        res.status(200).json({
            success: true,
            token,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
};