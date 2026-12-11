// routes/studentRoutes.js — CRUD endpoints for students
const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

// Turns Mongoose errors into clear messages for the frontend
function errorMessage(err) {
  if (err.code === 11000) return "A student with this roll number already exists";
  if (err.name === "ValidationError") {
    return Object.values(err.errors).map((e) => e.message).join(", ");
  }
  if (err.name === "CastError") return "Invalid student ID";
  return "Something went wrong on the server";
}

// READ ALL: GET /api/students?search=abc
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { rollNo: { $regex: search, $options: "i" } },
            { department: { $regex: search, $options: "i" } },
          ],
        }
      : {};
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: errorMessage(err) });
  }
});

// READ ONE: GET /api/students/:id
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: errorMessage(err) });
  }
});

// CREATE: POST /api/students
router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: errorMessage(err) });
  }
});

// UPDATE: PUT /api/students/:id
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,           // return the updated document
      runValidators: true, // apply schema rules on update too
    });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: errorMessage(err) });
  }
});

// DELETE: DELETE /api/students/:id
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(400).json({ message: errorMessage(err) });
  }
});

module.exports = router;
