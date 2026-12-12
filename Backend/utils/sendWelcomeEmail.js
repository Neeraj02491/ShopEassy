import transporter from '../config/email.js';

const sendWelcomeEmail = async (name, email) => {

    const info = await transporter.sendMail({
        from: `"ShopEassy" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Welcome to ShopEassy! 🛍️',

        html: `
            <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.7;">

                <h1 style="color: #1f2937;">
                    Welcome to ShopEassy, ${name}! 🎉
                </h1>

                <p>We're glad to have you here!</p>

                <p>
                    Thank you for creating an account with ShopEassy.
                    Your shopping journey starts here.
                </p>

                <p>
                    Discover your favourites and enjoy a smooth
                    and delightful shopping experience.
                </p>

                <h3 style="color: #1f2937;">
                    Happy Shopping! 🛍️
                </h3>

                <p>
                    Best Regards,<br/>
                    <strong>Team ShopEassy</strong>
                </p>

            </div>
        `
    });

    return info;
};

export default sendWelcomeEmail;