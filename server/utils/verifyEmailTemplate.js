const verifyEmailTemplate = ({ name, url }) => {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Verify Your Email - 3D Fly</title>
  </head>
  <body style="margin:0; padding:0; font-family: Arial, Helvetica, sans-serif; background-color:#f4f4f4;">
    <table align="center" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
      <tr>
        <td style="padding: 20px; text-align:center; background: linear-gradient(90deg, #ff8c00, #ff6600); border-radius:8px 8px 0 0; color:#fff;">
          <h1 style="margin:0; font-size:24px;">3D Fly</h1>
        </td>
      </tr>
      <tr>
        <td style="padding: 30px;">
          <h2 style="color:#333;">Hello ${name},</h2>
          <p style="color:#555; font-size:16px; line-height:1.5;">
            Thank you for registering with <strong>3D Fly</strong>. To complete your registration and activate your account, please verify your email address by clicking the button below:
          </p>
          <div style="text-align:center; margin: 30px 0;">
            <a href="${url}" 
              style="display:inline-block; padding: 14px 28px; background: linear-gradient(90deg, #ff8c00, #ff6600); color:#fff; font-size:16px; font-weight:bold; text-decoration:none; border-radius:6px;">
              Verify Email
            </a>
          </div>
          <p style="color:#777; font-size:14px; line-height:1.5;">
            If the button doesn’t work, copy and paste this link into your browser:
          </p>
          <p style="word-break: break-word; font-size:14px;">
            <a href="${url}" style="color:#ff6600; text-decoration:none;">${url}</a>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding: 20px; text-align:center; font-size:13px; color:#aaa; border-top:1px solid #eee;">
          © ${new Date().getFullYear()} 3D Fly. All rights reserved.
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};

export default verifyEmailTemplate;
