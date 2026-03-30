const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

router.post('/add', jobController.addJob);
router.get('/all', jobController.getAllJobs);
router.get('/execute/:id', jobController.testJobExecution);
router.delete('/delete/:id', jobController.deleteJob);

module.exports = router;