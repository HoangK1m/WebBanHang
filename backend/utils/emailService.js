const nodemailer = require('nodemailer');

// Mock email service for development
// In production, configure with real SMTP credentials
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASSWORD || 'your-app-password'
    }
});

// Send order confirmation email
const sendOrderConfirmation = async (customerEmail, customerName, orderData) => {
    try {
        const itemsList = orderData.items
            .map(item => `<li>${item.name} x${item.quantity} - ${item.price.toLocaleString()} VND</li>`)
            .join('');

        const totalPrice = orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; margin: 0; padding: 0; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #0066ff 0%, #0052cc 100%); color: white; padding: 20px; text-align: center; border-radius: 8px; }
                    .content { padding: 20px; background-color: #f9f9f9; }
                    .order-details { background: white; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #0066ff; }
                    .items-list { list-style: none; padding: 0; }
                    .items-list li { padding: 8px 0; border-bottom: 1px solid #eee; }
                    .total { font-size: 18px; font-weight: bold; color: #0066ff; margin-top: 15px; }
                    .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
                    .btn { background: linear-gradient(135deg, #0066ff 0%, #0052cc 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 15px 0; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>💎 ElectroHub - Order Confirmation</h1>
                    </div>
                    
                    <div class="content">
                        <p>Dear <strong>${customerName}</strong>,</p>
                        <p>Thank you for your order! We're excited to process it for you.</p>
                        
                        <div class="order-details">
                            <h3>Order Details</h3>
                            <p><strong>Order ID:</strong> ${orderData.orderId}</p>
                            <p><strong>Status:</strong> <span style="background: #ffd93d; padding: 5px 10px; border-radius: 5px;">${orderData.status}</span></p>
                            <p><strong>Order Date:</strong> ${new Date().toLocaleDateString('en-US')}</p>
                        </div>

                        <div class="order-details">
                            <h3>Items Ordered</h3>
                            <ul class="items-list">
                                ${itemsList}
                            </ul>
                            <div class="total">
                                Total: ${totalPrice.toLocaleString()} VND
                            </div>
                        </div>

                        <div class="order-details">
                            <h3>Delivery Information</h3>
                            <p><strong>Customer:</strong> ${customerName}</p>
                            <p><strong>Phone:</strong> ${orderData.phone}</p>
                            <p><strong>Address:</strong> ${orderData.address}</p>
                        </div>

                        <p style="text-align: center;">
                            <a href="http://localhost:3000/orders" class="btn">Track Your Order</a>
                        </p>

                        <p>We will notify you when your order is shipped. If you have any questions, please contact us.</p>
                        <p>Best regards,<br><strong>ElectroHub Team</strong></p>
                    </div>

                    <div class="footer">
                        <p>&copy; 2026 ElectroHub. All rights reserved.</p>
                        <p>This is an automated email. Please do not reply.</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        await transporter.sendMail({
            from: process.env.EMAIL_USER || 'noreply@electrohub.com',
            to: customerEmail,
            subject: `✅ Order Confirmation - ElectroHub (#${orderData.orderId})`,
            html: htmlContent
        });

        console.log(`Order confirmation email sent to ${customerEmail}`);
        return true;
    } catch (error) {
        console.error('Error sending email:', error.message);
        // Don't throw error - email failure shouldn't break order creation
        return false;
    }
};

module.exports = { sendOrderConfirmation };
