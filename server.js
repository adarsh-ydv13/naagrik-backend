// server.js

const express = require('express');
const cors = require('cors');
const vision = require('@google-cloud/vision');

const app = express();
const PORT = 3000;
const client = new vision.ImageAnnotatorClient();

// Middlewares & Database are the same
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
const complaintsDatabase = [];

// Login, Register, GET endpoints are the same
// ...

// **UPDATED** POST /complaints endpoint with logging
app.post('/complaints', (req, res) => {
    console.log("\n--- Request received on /complaints ---");
    try {
        const { category, details, location, landmark, imageName } = req.body;
        console.log("1. Complaint data received:", category);

        const complaintId = `NGK-${Date.now()}`;
        const newComplaint = { 
            id: complaintId, 
            category, 
            details, 
            location, 
            landmark, 
            imageName, 
            status: "Pending", 
            dateLodged: new Date().toLocaleDateString("en-IN") 
        };

        complaintsDatabase.push(newComplaint);
        console.log("2. Complaint saved to in-memory database.");
        console.log(newComplaint);

        console.log("3. Sending success response to frontend...");
        res.status(201).json({ success: true, message: 'Complaint lodged successfully!', complaintId: complaintId });
        console.log("4. Success response sent!");

    } catch (error) {
        console.error("--- !!! ERROR in /complaints endpoint !!! ---");
        console.error(error);
        res.status(500).json({ success: false, message: 'Failed to save complaint.' });
    }
});

// Analyze Image endpoint is the same
// ...
app.post('/analyze-image', async (req, res) => { /* ... */ });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});