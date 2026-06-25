const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- MONGODB CONNECTION ---------------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/employeeDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

/* ---------------- SCHEMA ---------------- */
const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  position: String,
  salary: String,
});

/* ---------------- MODEL (VERY IMPORTANT) ---------------- */
const Employee = mongoose.model("Employee", employeeSchema);

/* ---------------- ROUTES ---------------- */

// GET all employees
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ADD employee
app.post("/api/employees", async (req, res) => {
  try {
    const newEmployee = new Employee(req.body);
    await newEmployee.save();
    res.json(newEmployee);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE employee
app.delete("/api/employees/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ---------------- START SERVER ---------------- */
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});