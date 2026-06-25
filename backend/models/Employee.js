const express = require("express");
const router = express.Router();

// Temporary in-memory database
let employees = [];

/* ---------------- CREATE EMPLOYEE ---------------- */
router.post("/", (req, res) => {
    const newEmployee = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        position: req.body.position,
        salary: req.body.salary
    };

    employees.push(newEmployee);
    res.json(newEmployee);
});

/* ---------------- GET ALL EMPLOYEES ---------------- */
router.get("/", (req, res) => {
    res.json(employees);
});

/* ---------------- DELETE EMPLOYEE ---------------- */
router.delete("/:id", (req, res) => {
    employees = employees.filter(emp => emp.id != req.params.id);
    res.json({ message: "Employee deleted successfully" });
});

module.exports = router;