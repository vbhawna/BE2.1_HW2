const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

async function initializeDatabase() {
    await mongoose
    .connect(mongoUri)
    .then(() => console.log("Connected to Database"))
    .catch((error) => console.log("Error connecting to the database", error))    
}

module.exports = { initializeDatabase }

