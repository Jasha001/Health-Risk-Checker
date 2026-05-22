const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'public')));

// 1. Connect to MongoDB Atlas
// REPLACE 'your_password' and 'your_cluster_url' with your actual MongoDB Atlas connection string!
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://admin:your_password@your_cluster_url.mongodb.net/healthDB?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Successfully connected to MongoDB Atlas!"))
  .catch(err => console.error("Database connection error:", err));

// 2. Define the Schema
const HealthCheckSchema = new mongoose.Schema({
  age: Number,
  bloodPressureSys: Number,  // Systolic BP (top number)
  bloodPressureDia: Number,  // Diastolic BP (bottom number)
  sugarLevel: Number,        // Fasting blood sugar (mg/dL)
  riskResult: String,        // "Low", "Medium", "High"
  timestamp: { type: Date, default: Date.now }
});

const HealthCheck = mongoose.model('HealthCheck', HealthCheckSchema);

// 3. Rule-Based Classification Logic Helper
function calculateRisk(age, sys, dia, sugar) {
  // Simple rule-based expert logic thresholds
  // High Risk Thresholds
  if (sys >= 140 || dia >= 90 || sugar >= 126) {
    return "High";
  }
  // Medium Risk Thresholds (Pre-hypertension or Pre-diabetes)
  if ((sys >= 120 && sys < 140) || (dia >= 80 && dia < 90) || (sugar >= 100 && sugar < 126)) {
    return "Medium";
  }
  // Low Risk Thresholds (Normal Ranges)
  return "Low";
}

// 4. API Endpoint to handle submissions
app.post('/api/risk-check', async (req, res) => {
  try {
    const { age, bloodPressureSys, bloodPressureDia, sugarLevel } = req.body;

    // Validate inputs
    if (!age || !bloodPressureSys || !bloodPressureDia || !sugarLevel) {
      return res.status(400).json({ error: "All fields are required!" });
    }

    // Process Risk Level
    const risk = calculateRisk(
      Number(age), 
      Number(bloodPressureSys), 
      Number(bloodPressureDia), 
      Number(sugarLevel)
    );

    // Create DB Document
    const newCheck = new HealthCheck({
      age: Number(age),
      bloodPressureSys: Number(bloodPressureSys),
      bloodPressureDia: Number(bloodPressureDia),
      sugarLevel: Number(sugarLevel),
      riskResult: risk
    });

    // Save to Cloud MongoDB
    await newCheck.save();

    res.status(201).json({ 
      message: "Health evaluation completed and saved securely.", 
      result: newCheck 
    });
  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({ error: "Failed to process and save data." });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
