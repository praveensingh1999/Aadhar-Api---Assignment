console.log("njgerg");
const mysql = require('mysql2');

const db = mysql.createPool({
   host: "localhost",
  user: "root",
  password: "root@123",  
    database: "aadhar_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, conn) => {
    if (err) console.error("DB connection failed:", err);
    else {
        console.log("DB connected!");
        conn.release();
    }
});

module.exports = db;
