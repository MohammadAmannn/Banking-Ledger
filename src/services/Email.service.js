require('dotenv').config();
const nodemailer = require('nodemailer');

/**
 * Email Transporter Configuration
 *
 * This transporter uses Gmail's SMTP service with OAuth2 authentication.
 * It allows the application to send emails securely without exposing credentials.
 * The configuration is verified to ensure it's ready to send messages.
 */

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});


// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"DevWithAman" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// Function to send registration email to new users
async function sendRegistrationEmail(userEmail, name) {
  try {
    const subject = "Welcome to DevWithAman! 🎉";

    const text = `Hi ${name},\n\nWelcome to our app! We're glad to have you onboard here 
    
    .\n\nBest regards,\nTeam`;

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Welcome, ${name} 🎉</h2>
        <p>We're excited to have you join our platform You Have Successfully Registered.</p>
        <p>Start exploring and make the most out of it
        
        .</p>
        <br/>
        <p>Best regards,<br/><strong>Team</strong></p>
      </div>
    `;

    await sendEmail(userEmail, subject, text, html); //send email function is called here

    console.log("✅ Registration email sent successfully");
  } catch (error) {
    console.error("❌ Error sending registration email:", error.message);
  }
}


// Function to send transaction email to users after a successful transaction
async function sendtransactionEmail(userEmail, name, amount,toaccount){
  const subject = "Transaction Alert! 💸";
  const text = `Hi ${name},\n\nYou have successfully sent $${amount} to account ${toaccount}.\n\nBest regards,\nTeam`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2>Transaction Alert! 💸</h2>
      <p>Hi ${name},</p>
      <p>You have successfully sent <strong>$${amount}</strong> to account <strong>${toaccount}</strong>.</p>
      <br/>
      <p>Best regards,<br/><strong>Team</strong></p>
    </div>
  `;
  await sendEmail(userEmail, subject, text, html);
  console.log("✅ Transaction email sent successfully");
}

//function to send transaction email to users if traqnsaction fails
async function sendtransactionfailureEmail(userEmail, name, amount,toaccount){
  const subject = "Transaction Failed! ❌";
  const text = `Hi ${name},\n\nYour transaction of $${amount} to account ${toaccount} failed.\n\nBest regards,\nTeam`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2>Transaction Failed! ❌</h2>
      <p>Hi ${name},</p>
      <p>Your transaction of <strong>$${amount}</strong> to account <strong>${toaccount}</strong> failed.</p>
      <br/>
      <p>Best regards,<br/><strong>Team</strong></p>
    </div>
  `;
  await sendEmail(userEmail, subject, text, html);
  console.log("✅ Transaction failure email sent successfully");
}


module.exports = {
  sendEmail,
  sendRegistrationEmail,
  sendtransactionEmail,
  sendtransactionfailureEmail
}; 