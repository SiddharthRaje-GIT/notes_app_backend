const express = require("express");
const app = express();
const cors = require("cors");
const auth_router = require("./router/auth.js");
const contact_router = require("./router/contact.js");
const serviceRoute = require("./router/service-router.js")
const connectDB = require("./utils/db.js");
const mongoose = require("mongoose");


const corsOption = {
    origin: "http://localhost:5173",
    methods: "GET, POST, PUT, DELETE, PATCH, HEAD", 
    credentials: true
};

app.use(cors(corsOption));

connectDB().then(async ()=>{
    await console.log("database connection successful");   
})


app.use(express.urlencoded({ extended: true }));
app.use(express.json());



app.use("/api/auth", auth_router);
app.use("/api/form", contact_router);
app.use("/api/data", serviceRoute);


app.listen(5000, ()=>{
    console.log("listening to port 5000");   
})