const cron = require('node-cron');
const Job = require('../models/jobModel');
const { executeExternalQuery } = require('./sqlService');
const { generateExcelReport } = require('./reportService');
const { sendReportEmail } = require('./emailService');

const initScheduler = async () => {
  console.log('Initialisation du planificateur...');

  try {
    const jobs = await Job.getAll();
    
    jobs.forEach(job => {
      console.log(`Planification de la tâche : ${job.name} à [${job.schedule}]`);
      
      cron.schedule(job.schedule, async () => {
        console.log(`Exécution de la tâche planifiée : ${job.name}`);
        try {
          const results = await executeExternalQuery(job.db_config, job.sql_query);
          const fileName = `auto_report_${job.id}_${Date.now()}`;
          const filePath = await generateExcelReport(results, fileName);
          await sendReportEmail(job, filePath);
          console.log(`Rapport automatique envoyé pour : ${job.name}`);
        } catch (err) {
          console.error(`Erreur dans la tâche planifiée ${job.name} :`, err.message);
        }
      });
    });
  } catch (error) {
    console.error('Erreur du planificateur :', error.message);
  }
};

module.exports = { initScheduler };