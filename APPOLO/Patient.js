const express = require("express");
const router = express.Router();

const patients = [
    { id: "P101", name: "Rahul", age: 25, disease: "Fever" },
    { id: "P102", name: "Anjali", age: 30, disease: "Diabetes" },
    { id: "P103", name: "Vikas", age: 45, disease: "Heart Disease" },
    { id: "P104", name: "Sneha", age: 18, disease: "Cold" },
    { id: "P105", name: "Kiran", age: 50, disease: "Asthma" },
    { id: "P106", name: "Deepa", age: 35, disease: "Migraine" }
];

router.get("/", (req, res) => {
    res.json(patients);
});

module.exports = router;