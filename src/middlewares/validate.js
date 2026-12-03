const validateBody = (fields) => (req, res, next) => {
    const body = req.body || {};
    const missing = fields.filter((field) => !body[field]);

    if (missing.length > 0) {
        const error = new Error(`Faltan campos obligatorios: ${missing.join(", ")}`);
        error.status = 400;
        return next(error);
    }
    next();
};

module.exports = validateBody;