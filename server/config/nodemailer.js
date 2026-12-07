import nodemailer from 'nodemailer';

// console.log("Nodemailer USER:", process.env.SMTP_USER);
// console.log("Nodemailer PASS exists:", !!process.env.SMTP_PASS);

const transporter = nodemailer.createTransport({
    host:'smtp-relay.brevo.com',
    port:587,
    secure:false,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PASS,
    }
       
});

export default transporter;