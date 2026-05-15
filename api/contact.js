import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { user_name, user_email, user_phone, message } = req.body;

  // Validate required fields
  if (!user_name || !user_email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"Anavi Global Website" <${process.env.EMAIL_USER}>`,
    to: 'info@anaviglobal.com',
    subject: `🚀 New Sales Lead: ${user_name}`,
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
              <td style="padding: 10px 0; color: #333;">${user_name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; font-weight: bold;">Email:</td>
              <td style="padding: 10px 0; color: #333;"><a href="mailto:${user_email}" style="color: #388E3C; text-decoration: none;">${user_email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; font-weight: bold;">Phone:</td>
              <td style="padding: 10px 0; color: #333;">${user_phone || 'Not Provided'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
            <p style="font-weight: bold; color: #666; margin-bottom: 10px;">Message:</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; border-left: 4px solid #388E3C; color: #444; line-height: 1.6;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
        </div>
        
        <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; color: #999;">
          <p style="margin: 0;">This email was automatically generated from the Anavi Global contact form.</p>
          <p style="margin: 5px 0 0;">© ${new Date().getFullYear()} Anavi Global</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ error: 'Error sending email' });
  }
}
