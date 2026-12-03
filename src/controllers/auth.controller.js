const service = require("../services/auth.service");

const register = async (req, res, next) => {
    try {
        res.status(201).json(await service.register(req.body));
    } catch (error) {
        next(error);
    }
};

const verifyEmail = async (req, res, next) => {
    try {
        res.json(await service.verifyEmail(req.params.token));
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        res.json(await service.login(req.body));
    } catch (error) {
        next(error);
    }
};

module.exports = { register, verifyEmail, login };