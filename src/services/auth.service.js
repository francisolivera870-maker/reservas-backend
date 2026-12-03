const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const userRepository = require("../repositories/user.repository");
const { sendVerificationEmail } = require("./email.service");

const httpError = (status, message) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

const register = async ({ name, email, password }) => {
    if (password.length < 6) {
        throw httpError(400, "La contraseña debe tener al menos 6 caracteres");
    }

    const existing = await userRepository.findByEmail(email.toLowerCase());
    if (existing) throw httpError(409, "El email ya está registrado");

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    await userRepository.create({
        name,
        email,
        password: hashedPassword,
        verificationToken,
    });

    const link = `${process.env.BASE_URL}/api/auth/verify/${verificationToken}`;
    console.log("Link de verificación:", link);

    try {
        await sendVerificationEmail(email, link);
    } catch (error) {
        console.error("No se pudo enviar el email:", error.message);
    }

    return { message: "Usuario registrado. Revisá tu email para verificar la cuenta." };
};

const verifyEmail = async (token) => {
    const user = await userRepository.findByVerificationToken(token);
    if (!user) throw httpError(400, "Token de verificación inválido");
    await userRepository.markVerified(user._id);
    return { message: "Cuenta verificada. Ya podés iniciar sesión." };
};

const login = async ({ email, password }) => {
    const user = await userRepository.findByEmail(email.toLowerCase());
    const validPassword = user && (await bcrypt.compare(password, user.password));
    if (!validPassword) throw httpError(401, "Credenciales inválidas");

    if (!user.isVerified) {
        throw httpError(403, "Tenés que verificar tu email antes de ingresar");
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    });

    return { token, user: { id: user._id, name: user.name, email: user.email } };
};

module.exports = { register, verifyEmail, login };