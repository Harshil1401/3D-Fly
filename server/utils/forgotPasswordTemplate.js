const forgotPasswordTemplate = ({ name, otp }) => {
  return `
  <div style="font-family: Arial, sans-serif; color: #333; padding: 20px;">
    <h2 style="color: #0056b3;">3DFly - Password Reset Request</h2>

    <p>Hi <strong>${name}</strong>,</p>

    <p>We received a request to reset your password for your <strong>3DFly</strong> account.</p>
    <p>Please use the One-Time Password (OTP) below to reset your password:</p>

    <div style="background:#f4f4f4; border: 1px solid #ddd; font-size:24px; 
                padding:15px; text-align:center; font-weight:bold; letter-spacing:3px; margin:20px 0;">
      ${otp}
    </div>

    <p>This OTP is valid for <strong>1 hour</strong>. For your security, please do not share this code with anyone.</p>

    <p>If you did not request a password reset, you can safely ignore this email — your account is still secure.</p>

    <br/>
    <p>Best regards,</p>
    <p><strong>The 3DFly Team</strong></p>
  </div>
  `
}

export default forgotPasswordTemplate;
