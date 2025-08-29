// utils/emailTemplates.js

export const orderConfirmationTemplate = ({ userName, orderId, orderItems = [], totalAmt = 0 }) => {
  const itemsHtml = orderItems.map(item => {
    const price = Number(item.price || 0);
    const qty = Number(item.quantity || 0);
    return `
      <tr>
        <td style="padding:8px;border:1px solid #ddd;">${item.name}</td>
        <td style="padding:8px;border:1px solid #ddd; text-align:center;">${qty}</td>
        <td style="padding:8px;border:1px solid #ddd; text-align:right;">₹${price.toFixed(2)}</td>
        <td style="padding:8px;border:1px solid #ddd; text-align:right;">₹${(price * qty).toFixed(2)}</td>
      </tr>
    `;
  }).join("");

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Order Confirmation - 3D Fly</title>
  </head>
  <body style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px; margin:0;">
    <table align="center" width="100%" border="0" cellspacing="0" cellpadding="0" 
           style="max-width:650px; margin:auto; background:#fff; border-radius:8px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <tr>
        <td style="padding:20px; text-align:center; background:linear-gradient(90deg,#ff8c00,#ff6600); border-radius:8px 8px 0 0; color:#fff;">
          <h1 style="margin:0; font-size:24px;">3D Fly</h1>
        </td>
      </tr>

      <!-- Body -->
      <tr>
        <td style="padding:30px;">
          <h2 style="color:#333;">Thank you for your order, ${userName || "Customer"}!</h2>
          <p style="color:#555; font-size:16px; line-height:1.5;">
            Your order <strong>${orderId || ""}</strong> has been successfully placed.
          </p>

          <table style="width:100%; border-collapse:collapse; margin:20px 0; font-size:15px;">
            <thead>
              <tr style="background:#f2f2f2;">
                <th style="padding:10px;border:1px solid #ddd; text-align:left;">Product</th>
                <th style="padding:10px;border:1px solid #ddd; text-align:center;">Qty</th>
                <th style="padding:10px;border:1px solid #ddd; text-align:right;">Unit Price</th>
                <th style="padding:10px;border:1px solid #ddd; text-align:right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
              <tr>
                <td colspan="3" style="padding:10px; text-align:right; font-weight:bold; border:1px solid #ddd;">Total(after discount)</td>
                <td style="padding:10px; text-align:right; font-weight:bold; border:1px solid #ddd; color:#ff6600;">
                  ₹${Number(totalAmt || 0).toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>

          <p style="margin-top:20px; color:#555; font-size:15px;">
            We’ll notify you once your order is shipped.  
          </p>

          <p style="margin-top:30px; font-size:14px; color:#777;">
            Best Regards,<br><strong>The 3D Fly Team</strong>
          </p>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:15px; text-align:center; font-size:12px; color:#aaa; border-top:1px solid #eee;">
          © ${new Date().getFullYear()} 3D Fly. All rights reserved.
        </td>
      </tr>

    </table>
  </body>
  </html>
  `;
};
