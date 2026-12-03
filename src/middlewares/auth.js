const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        const error = new Error("Token requerido");
        error.status = 401;
        return next(error);
    }

    try {
        const payload = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
        req.user = { id: payload.id };
        next();
    } catch (err) {
        console.log("Error JWT:", err.message);
        const error = new Error("Token inválido o expirado");
        error.status = 401;
        next(error);
    }
};

module.exports = auth;