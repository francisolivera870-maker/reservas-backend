const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 2525,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
});

const sendVerificationEmail = async (to, link) => {
    await transporter.sendMail({
        from: `"Reservas" <${process.env.EMAIL_FROM}>`,
        to,
        subject: "Verificá tu cuenta",
        html: `<p>¡Gracias por registrarte! Para activar tu cuenta hacé clic acá:</p>
        <p><a href="${link}">${link}</a></p>`,
    });
};

module.exports = { sendVerificationEmail };