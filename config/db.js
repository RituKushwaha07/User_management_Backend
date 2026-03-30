const mongoose = require("mongoose");

// const URI = "mongodb://localhost:27017/mern_ritu";

// mongoose.connect(URI);
const URI = process.env.MONGODB_URI;
// console.log(URI)


const connectDb = async () => {
    try {
        await mongoose.connect(URI)
        console.log("connection successful to DB");
    } catch (error) {
        console.log("database connection failed");
        process.exit(0);
    }
};

module.exports = connectDb;