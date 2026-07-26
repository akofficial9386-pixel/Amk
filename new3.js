import express from "express";
import cors from "cors";

import connection from "./db1.js";

var web = express();
web.use(express.json());
web.use(cors());
//web.use(express.static("java/public"));


console.log("program started");

web.post("/add", (req, res) => {

    console.log("Post/add request recieved");
    /*console.log(req.body);*/

    const { username, userid, email, password } = req.body;

    const sql = "insert into data(username,userid,email,password) values(?,?,?,?)";

    connection.query(sql, [username, userid, email, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                error: true,
                message: "DB error"
            });
        }
        else {
            res.json({
                error: false,
                message: "Data added"
            });
        }
    });
})

web.get("/", (req, res) => {
    console.log("recieved");
    res.send("server is working");
})

web.delete("/data/:username", (req, res) => {  // directly type name of movie in place of :name in the url delete no need to type everything in jsaon body.
    res.status(200).json({
        errro: false,
        message: "user deleted"
    })
})


web.get("/", (req, res) => {
    res.send("HELLO! EXPRESS IS WORKING");
});

web.listen(5000, () => {
    console.log("App is running on port 5000")
})



/*console.log(Movie)
Movie.push({
    name: "Interstellar",
    year: 2014,
    rating: 8.6
})*/

