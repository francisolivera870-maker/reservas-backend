const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendVerificationEmail = async (to, link) => {
    await transporter.sendMail({
        from: `"Reservas" <${process.env.EMAIL_USER}>`,
        to,
        subject: "Verificá tu cuenta",
        html: `<p>¡Gracias por registrarte! Para activar tu cuenta hacé clic acá:</p>
            <p><a href="${link}">${link}</a></p>`,
    });
};

module.exports = { sendVerificationEmail };