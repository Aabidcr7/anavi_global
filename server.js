import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post('/api/contact', (req, res) => {
  const { user_name, user_email, user_phone, message } = req.body;

  if (!user_name || !user_email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('Missing EMAIL_USER or EMAIL_PASS in environment');
    return res.status(500).json({ error: 'Email is not configured on the server' });
  }

  const safeName = escapeHtml(user_name);
  const safeEmail = escapeHtml(user_email);
  const safePhone = escapeHtml(user_phone || 'Not Provided');
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  const mailOptions = {
    from: `"Anavi Global Website" <${process.env.EMAIL_USER}>`,
    to: 'info@anaviglobal.com',
    subject: `🚀 New Sales Lead: ${user_name}`.slice(0, 200),
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #388E3C; color: white; padding: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 24px;">New Website Inquiry</h2>
          <p style="margin: 5px 0 0; opacity: 0.9;">Anavi Global Lead Management</p>
        </div>
        
        <div style="padding: 30px; background-color: #ffffff;">
          <p style="font-size: 16px; color: #333; margin-bottom: 25px;">
            Hello, you have received a new business inquiry from the Anavi Global website. Here are the details:
          </p>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #666; width: 130px; font-weight: bold;">Full Name:</td>
              <td style="padding: 10px 0; color: #333;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; font-weight: bold;">Email:</td>
              <td style="padding: 10px 0; color: #333;"><a href="mailto:${encodeURIComponent(user_email)}" style="color: #388E3C; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; font-weight: bold;">Phone:</td>
              <td style="padding: 10px 0; color: #333;">${safePhone}</td>
            </tr>
          </table>
          
          <div style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
            <p style="font-weight: bold; color: #666; margin-bottom: 10px;">Message:</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; border-left: 4px solid #388E3C; color: #444; line-height: 1.6;">
              ${safeMessage}
            </div>
          </div>
        </div>
        
        <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; color: #999;">
          <p style="margin: 0;">This email was automatically generated from the Anavi Global contact form.</p>
          <p style="margin: 5px 0 0;">© ${new Date().getFullYear()} Anavi Global</p>
        </div>
      </div>
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Error sending email:', error);
      return res.status(500).json({ error: 'Error sending email' });
    } else {
      console.log('Email sent:', info.response);
      return res.status(200).json({ message: 'Email sent successfully' });
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
