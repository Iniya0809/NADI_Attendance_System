const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Iniya8925",
    database: "nadi_attendance"
});


connection.connect((err)=>{
    if(err){
        console.log("Database connection failed");
    }
    else{
        console.log("Database connected");
    }
});


module.exports = connection;