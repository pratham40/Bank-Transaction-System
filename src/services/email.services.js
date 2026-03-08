const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host:"smtp-relay.brevo.com",
    port:587,
    auth:{
        user:process.env.SMTP_LOGIN,
        pass:process.env.SMTP_API_KEY
    }
});


transporter.verify().then(()=>{
    console.log("Email transporter is ready to send emails");
    
}).catch((error)=>{
    console.error("Error setting up email transporter:",error);
});



module.exports = transporter;





async function sendEmail(to, subject, text) {
    const mailOptions = {
        from: process.env.SMTP_EMAIL,
        to,
        subject,
        text
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to ${to} with subject "${subject}"`);
    } catch (error) {
        console.error(`Error sending email to ${to}:`, error);
    }
}

async function sendRegistrationEmail(user) {
    const subject = "Welcome to Bank Transaction System!";
    const text = `Hi ${user.name},\n\nThank you for registering at our Bank Transaction System. We're excited to have you on board!\n\nBest regards,\nBank Transaction System Team`;

    await sendEmail(user.email, subject, text);
}

module.exports = {
    sendEmail,
    sendRegistrationEmail
};