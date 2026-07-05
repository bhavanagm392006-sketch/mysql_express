const express = require("express");
const router = express.Router();

const medicines = [
    { id: "M101", name: "Paracetamol", company: "Cipla", price: 20 },
    { id: "M102", name: "Amoxicillin", company: "Sun Pharma", price: 80 },
    { id: "M103", name: "Cetirizine", company: "Dr. Reddy's", price: 30 },
    { id: "M104", name: "Vitamin C", company: "Himalaya", price: 50 },
    { id: "M105", name: "Ibuprofen", company: "Abbott", price: 40 },
    { id: "M106", name: "Dolo 650", company: "Micro Labs", price: 35 }
];

router.get("/", (req, res) => {
    res.json(medicines);
});

module.exports = router;