const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors({
    origin: "https://student-hub-zeta-nine.vercel.app",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
   ssl: process.env.DB_ENABLE_SSL === "true" ? {
    minVersion: "TLSv1.2"
} : null
});
db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("MySQL Connected Successfully!");
    }
});

// Test API
app.get("/", (req, res) => {
    res.send("Student Management API is Running!");
});
// Register a Student
app.post("/students", (req, res) => {
    const { name, email, age, course } = req.body;

    const sql = "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, age, course], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student registered successfully!",
            studentId: result.insertId
        });
    });
});
// Get All Students
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(results);
    });
});
// Update Student
app.put("/students/:id", (req, res) => {
    const { name, email, age, course } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE students
        SET name = ?, email = ?, age = ?, course = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, age, course, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully!" });
    });
});
// Delete Student
app.delete("/students/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully!" });
    });
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});