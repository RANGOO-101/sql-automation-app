const Job = require('../models/jobModel');
const { generateExcelReport } = require('../services/reportService');
const { executeExternalQuery } = require('../services/sqlService');
const { sendReportEmail } = require('../services/emailService');
const db = require('../config/db'); 

exports.addJob = async (req, res) => {
  try {
    const newJob = await Job.create(req.body);
    res.status(201).json({ success: true, data: newJob });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.getAll(); 
    res.status(200).json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.testJobExecution = async (req, res) => {
  try {
    const { id } = req.params;
    const jobs = await Job.getAll();
    const targetJob = jobs.find(j => j.id == id);

    if (!targetJob) return res.status(404).json({ error: "Job not found" });

    const results = await executeExternalQuery(targetJob.db_config, targetJob.sql_query);
    const fileName = `report_${id}_${Date.now()}`;
    const filePath = await generateExcelReport(results, fileName);

    await sendReportEmail(targetJob, filePath);
    console.log(`Email sent successfully to: ${targetJob.recipient_email}`);

    res.status(200).json({
      success: true,
      message: "Le rapport a été généré et envoyé par e-mail avec succès !",
      fileName: `${fileName}.xlsx`
    });

  } catch (error) {
    console.error("Error in execution:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM jobs WHERE id = $1', [id]);
    res.status(200).json({ success: true, message: "Job supprimé avec succès" });
  } catch (err) { 
    res.status(500).json({ success: false, error: err.message }); 
  }
};