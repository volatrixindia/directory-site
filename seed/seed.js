const mongoose = require('mongoose');
require('dotenv').config();
const Company = require('../models/Company');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("DB Connected");
  seed();
}).catch(console.log);

const companies = [
  { name: "SUNLAND GROUP LIMITED", description: "A real estate and property development firm.", industry: "Real Estate", location: "Australia" },
  { name: "SEQUOIA FINANCIAL GROUP LTD", description: "Wealth management and investment services.", industry: "Finance", location: "Australia" },
  { name: "AUSTRALIAN PETRO CHEMICAL STORAGE PTY LTD", description: "Chemical and fuel storage company.", industry: "Petrochemical", location: "Australia" },
  { name: "OLEUM HOLDINGS PTY LTD", description: "Oil and gas investment group.", industry: "Energy", location: "Australia" },
  { name: "PET UNIVERSE VETERINARY CENTRE PTY LTD", description: "Veterinary services and pet care.", industry: "Veterinary", location: "Australia" }
];

async function seed() {
  await Company.deleteMany({});
  await Company.insertMany(companies);
  console.log("Seeded successfully");
  mongoose.connection.close();
}
