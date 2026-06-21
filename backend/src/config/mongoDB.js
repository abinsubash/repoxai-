const mongoose = require("mongoose");

const ConnectionString = "mongodb+srv://abinsubashkk:IfGSd35x13WYuiSa@cluster0.5wz6m.mongodb.net/repoxai";

async function mongoConnect() {
  try {
    await mongoose.connect(ConnectionString);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

module.exports = mongoConnect;