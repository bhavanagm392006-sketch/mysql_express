const express = require("express");
const app = express();

const doctor = require("./doctor");
const patient = require("./patient");
const staff = require("./staff");
const pharmacy = require("./pharmacy");

app.use("/doctor", doctor);
app.use("/patient", patient);
app.use("/staff", staff);
app.use("/pharmacy", pharmacy);

app.listen(3000, () => {
    console.log("Apollo Hospital Server running on port 3000");
});