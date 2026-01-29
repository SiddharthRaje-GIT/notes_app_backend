const mongoose = require("mongoose");

// 'mongodb://127.0.0.1:27017/reactback'

const uri = "mongodb://127.0.0.1:27017/reactback";

const connectDB = async () => {
    try {
        await mongoose.connect(uri);
        console.log("connection to reacrback dbs successfull");        
    } catch (error) {
        console.error("dbs connection failed");
        process.exit(0);
    }   
}
module.exports = connectDB;