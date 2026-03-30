const nodemailer = require('nodemailer');

const sendReportEmail = async (jobDetails, filePath) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: `"SQL Automation Bot" <${process.env.EMAIL_USER}>`,
    to: jobDetails.recipient_email,
    subject: `Rapport Automatique : ${jobDetails.name}`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.6; max-width: 600px; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">Bonjour,</h2>
        <p>Le système a généré un nouveau rapport pour vous.</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Nom du Job :</strong> ${jobDetails.name}</p>
          <p><strong>Date :</strong> ${new Date().toLocaleString('fr-FR')}</p>
          <p><strong>Requête :</strong> <br><code style="background: #eee; padding: 2px 5px;">${jobDetails.sql_query}</code></p>
        </div>

        <p>Veuillez trouver le fichier <b>Excel</b> en pièce jointe.</p>
        
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #888; text-align: center;">
          Ceci est un message automatique généré par le système SQL Automation.
        </p>
      </div>
    `,
    attachments: [
      {
        filename: `${jobDetails.name}_Report.xlsx`,
        path: filePath
      }
    ]
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (error) {
    console.error("Email Error:", error.message);
    throw error;
  }
};

module.exports = { sendReportEmail };