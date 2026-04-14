const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "shaurya12business@gmail.com",
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: "shaurya12business@gmail.com",
      subject: `New message from ${name}`,
      text: `Email: ${email}\nMessage: ${message}`,
    });

    res.send({ success: true });
  } catch (err) {
    res.status(500).send({ error: "Failed to send email" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));