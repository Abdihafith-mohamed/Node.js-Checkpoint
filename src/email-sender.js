// Task 5: Email Sender using nodemailer
import nodemailer from "nodemailer";

// Create a transporter object
// Note: Use your email service credentials
// For Gmail: Enable "Less secure app access" or use App Password
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com",      // Replace with your email
    pass: "your-app-password"          // Replace with your app password
  }
});

// Email options
const mailOptions = {
  from: "your-email@gmail.com",        // Replace with your email
  to: "your-email@gmail.com",          // Replace with recipient email
  subject: "Test Email from Node.js",
  html: "<h1>Hello!</h1><p>This is a test email from Node.js</p>"
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error sending email:", error);
  } else {
    console.log("Email sent successfully:", info.response);
  }
});
