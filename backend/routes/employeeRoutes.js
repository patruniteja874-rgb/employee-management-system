const express = require("express");
const router = express.Router();

// temporary database (no MongoDB)
let employees = [];

/* ---------------- GET ALL ---------------- */
router.get("/", (req, res) => {
    res.json(employees);
});

/* ---------------- ADD EMPLOYEE ---------------- */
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

/* ---------------- DELETE EMPLOYEE ---------------- */
router.delete("/:id", (req, res) => {
    employees = employees.filter(emp => emp.id != req.params.id);
    res.json({ message: "Employee deleted" });
});

module.exports = router;