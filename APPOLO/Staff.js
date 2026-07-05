const express = require("express");
const router = express.Router();

const staff = [
    { id: "S101", name: "Mahesh", role: "Nurse", phone: "9000011111" },
    { id: "S102", name: "Ramesh", role: "Receptionist", phone: "9000011112" },
    { id: "S103", name: "Suma", role: "Lab Technician", phone: "9000011113" },
    { id: "S104", name: "Harsha", role: "Pharmacist", phone: "9000011114" },
    { id: "S105", name: "Kavya", role: "Ward Assistant", phone: "9000011115" },
    { id: "S106", name: "Rohit", role: "Cleaner", phone: "9000011116" }
];

// Get all staff
router.get("/", (req, res) => {
    res.json(staff);
});

// Get staff by ID
router.get("/get-staff-details/:id", (req, res) => {
    const result = staff.find(s => s.id === req.params.id);

    if (result) {
        res.json(result);
    } else {
        res.status(404).json({ message: "Staff not found" });
    }
});

module.exports = router;