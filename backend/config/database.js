const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = "mongodb+srv://Admin:Buildyourself_up@cluster0.nwvumpm.mongodb.net/Shoerepairmis_DB?retryWrites=true&w=majority&appName=Cluster0";

    const conn = await mongoose.connect(uri); // no extra options needed in Mongoose v7+
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;