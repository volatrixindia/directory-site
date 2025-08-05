const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: String,
  description: String,
  industry: String,
  website: String,
  location: String
});

module.exports = mongoose.model('Company', companySchema);
