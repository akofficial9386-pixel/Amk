import express from "express";
import cors from "cors";
/*import twilio from "twilio";*/

import connection from "./db1.js";

var web = express();
web.use(express.json());
web.use(cors());

console.log("program started");

web.post("/add", (req, res) => {

    console.log("Post/add request recieved");
    console.log(req.body);

    const { username, email, password, role, phone } = req.body;

    const sql = "insert into dbase(username,email,password,role,phone) values(?,?,?,?,?)";

    connection.query(sql, [username, email, password, role, phone], (err, result) => {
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
                message: "Data added",
                userid: result.insertId,
                username: username,
                phone: phone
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
        error: false,
        message: "user deleted"
    })
})

web.post("/product/add", (req, res) => {
    console.log(req.body);

    const { type, name, price, description, owner } = req.body;

    const mysql = "insert into product(type, name, price, description, owner) values(?,?,?,?,?)";

    connection.query(mysql, [type, name, price, description, owner], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).json({
                error: true,
                message: "Something went wrong !"
            });
        } else {
            res.json({
                error: false,
                message: "Product added"
            });
        }
    });
});

web.get("/product/list", (req, res) => {
    {
        console.log("recieved");
        const sqlresponse = connection.query("select * from product", [], (err, result) => {
            if (err) {
                console.log(err);
                res.status(500).json({
                    error: true,
                    message: "Something went wrong !"
                });
            } else {
                console.log(result);
                res.status(200).json({
                    error: false,
                    message: "Product list",
                    data: result
                });
            }
        });
    }
})

web.post("/order", (req, res) => {

    const {
        customer_id,
        customer_name,
        product_name,
        quantity,
        address
    } = req.body;

    console.log("Order received:", req.body);

    const sql = `
        INSERT INTO \`order\`
        (customer_id, customer_name, product_name, quantity, address)
        VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [customer_id, customer_name, product_name, quantity, address],
        (err, result) => {

            if (err) {
                console.log("SQL ERROR:", err);

                return res.status(500).json({
                    error: true,
                    message: err.message
                });
            }

            console.log("Order saved successfully!");

            const vendorSql = `
                SELECT d.username, d.phone
                FROM product p
                JOIN dbase d ON p.owner = d.userid
                WHERE p.name = ?
            `;

            connection.query(
                vendorSql,
                [product_name],
                (vendorErr, vendorResult) => {

                    if (vendorErr) {
                        console.log("VENDOR ERROR:", vendorErr);

                        return res.status(500).json({
                            error: true,
                            message: "Order saved but vendor lookup failed"
                        });
                    }

                    if (vendorResult.length === 0) {
                        console.log("No vendor found for this product");

                        return res.json({
                            error: false,
                            message: "Order placed, but vendor not found"
                        });
                    }

                    const vendor = vendorResult[0];

                    console.log("\nNEW ORDER NOTIFICATION");
                    console.log("Vendor:", vendor.username);
                    console.log("Phone:", vendor.phone);
                    console.log("Product:", product_name);
                    console.log("Quantity:", quantity);
                    console.log("Address:", address);
                    console.log("Customer:", customer_name);
                    console.log("NOTIFICATION SENT\n");

                    return res.json({
                        error: false,
                        message: "Order placed and vendor notified",
                        vendor: vendor.username
                    });
                }
            );
        }
    );
});

const PORT = process.env.PORT || 5000;

web.listen(PORT, () => {
    console.log("App is running on port " + PORT);
});

web.listen(5000, () => {
    console.log("App is running on port 5000")
})



