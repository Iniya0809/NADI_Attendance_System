const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req,res)=>{
    res.send("NADI Attendance Backend Running");
});

app.post("/addEmployee", (req,res)=>{

    const data = req.body;

    const sql = `
    INSERT INTO employees
    (employee_id, name, department, designation, phone, joining_date, photo)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        data.employee_id,
        data.name,
        data.department,
        data.designation,
        data.phone,
        data.joining_date,
        data.photo
    ], (err,result)=>{

        if(err){
            console.log(err);
            res.send("Error");
        }
        else{
            res.send("Employee Added");
        }

    });

});
app.get("/employees", (req, res) => {

    const sql = "SELECT * FROM employees";

    db.query(sql, (err, result) => {

        if (err) {
            res.send(err);
        } else {
            res.json(result);
        }

    });

});
app.get("/employee/:id", (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM employees WHERE employee_id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            res.send("Error");
        } else {
            res.json(result[0]);
        }

    });

});
app.get("/attendance-history", (req, res) => {

    const sql = `
    SELECT attendance.employee_id,
            employees.name,
            attendance.date,
            attendance.status
    FROM attendance
    INNER JOIN employees
    ON attendance.employee_id = employees.employee_id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.send("Error");
        } else {
            res.json(result);
        }

    });

});
app.post("/attendance", (req, res) => {

    const { employee_id, attendance_date, status } = req.body;

    const checkSql = `
    SELECT * FROM attendance
    WHERE employee_id = ? AND date = ?
    `;

    db.query(checkSql, [employee_id, attendance_date], (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Error");
        }

        if (result.length > 0) {
            return res.send("Attendance Already Marked");
        }

        const sql = `
        INSERT INTO attendance (employee_id, date, status)
        VALUES (?, ?, ?)
        `;

        db.query(sql, [employee_id, attendance_date, status], (err, result) => {

            if (err) {
                console.log(err);
                return res.send("Error");
            }

            res.send("Attendance Saved");

        });

    });

});
app.put("/updateEmployee", (req, res) => {

    const data = req.body;

    const sql = `
    UPDATE employees
    SET
        name = ?,
        department = ?,
        designation = ?
    WHERE employee_id = ?
    `;

    db.query(sql, [
        data.name,
        data.department,
        data.designation,
        data.employee_id
    ], (err, result) => {

        if (err) {
            console.log(err);
            res.send("Error");
        }
        else {
            res.send("Employee Updated");
        }

    });

});
app.delete("/deleteEmployee/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM employees WHERE employee_id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            res.send("Error");
        }
        else {
            res.send("Employee Deleted");
        }

    });

});
app.get("/report/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
    SELECT status, COUNT(*) AS total
    FROM attendance
    WHERE employee_id = ?
    GROUP BY status
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            res.send("Error");
        } else {
            res.json(result);
        }

    });

});
app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});