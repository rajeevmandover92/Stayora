const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_APP_PASS,
  },
});

const sendWelcomeEmail = async (email, username) => {
  await transporter.sendMail({
    from: `"Stayora" <${process.env.EMAIL}>`,
    to: email,
    subject: "Welcome to Stayora!",
   html: `
      <h2>Hey ${username}! 👋</h2>

      <p>We're excited to have you as part of Stayora!</p>

      <p>Discover unique stays, explore beautiful destinations,
      and find the perfect place for your next adventure.</p>

      <p>Your account is ready. Your personal information
      is handled securely.</p>

      <p>Start exploring and make your next trip memorable!</p>

      <br>
      <strong>Happy exploring! 🥰</strong>
      <br><br>
      <strong>Team Stayora</strong>
    `,
  });
};

module.exports = sendWelcomeEmail;