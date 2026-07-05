const express = require("express");
const router = express.Router();

const doctors = [
    { id: "D101", name: "Dr. Ravi", specialization: "Cardiologist", phone: "9876543210" },
    { id: "D102", name: "Dr. Priya", specialization: "Dermatologist", phone: "9876543211" },
    { id: "D103", name: "Dr. Arun", specialization: "Neurologist", phone: "9876543212" },
    { id: "D104", name: "Dr. Sneha", specialization: "Pediatrician", phone: "9876543213" },
    { id: "D105", name: "Dr. Kiran", specialization: "Orthopedic", phone: "9876543214" },
    { id: "D106", name: "Dr. Meena", specialization: "ENT", phone: "9876543215" }
];

router.get("/", (req, res) => {
    res.json(doctors);
});

module.exports = router;