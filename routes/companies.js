const express = require('express');
const router = express.Router();
const Company = require('../models/Company');

// Home - list all companies
router.get('/', async (req, res) => {
  const search = req.query.search || "";
  const companies = await Company.find({ name: new RegExp(search, 'i') });
  res.render('index', { companies, search });
});

// Detail page
router.get('/company/:id', async (req, res) => {
  const company = await Company.findById(req.params.id);
  res.render('company', { company });
});

module.exports = router;
