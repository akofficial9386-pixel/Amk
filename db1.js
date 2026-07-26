
import mysql from "mysql2";


const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "data"
});

connection.connect((err) => {
    if (err) {
        console.log(err);
    }
    else {
        console.log("Database connected");
    }
});



export default connection;








/*

Browser
   ↓
http://localhost:5500
   ↓
Express
   ↓
index.html (UI)
   ↓
fetch("/add")
   ↓
Express
   ↓
MySQL         

*/