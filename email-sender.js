// email-sender.js
const nodemailer = require('nodemailer');

// Create a transporter — this uses Gmail
// For Gmail you need an App Password, NOT your normal password
// Go to: Google Account → Security → 2-Step Verification → App Passwords → Generate one
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mike@gmail.com',       // ← put your Gmail here
    pass: 'your-app-password-here',     // ← put your App Password here (not your normal password)
  },
});

// Email options
const mailOptions = {
  from:    'mike@gmail.com',      // ← same Gmail
  to:      'mike@gmail.com',      // ← send to yourself
  subject: 'Test Email from Node.js',
  html:    '<h1>Hello from Node.js!</h1><p>This email was sent using Nodemailer.</p>',
};

// Send the email
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log('Error sending email:', err);
    return;
  }
  console.log('Email sent successfully!', info.response);
});