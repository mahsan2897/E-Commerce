const mongoose = require('mongoose');


const connectDB = async () => {
    const encodedPassword = encodeURIComponent(process.env.DB_PASSWORD);
    await mongoose.connect(
  `mongodb+srv://${process.env.DB_USERNAME}:${encodedPassword}@cluster0.pub0uh5.mongodb.net/${process.env.DB_NAME}?authSource=admin&retryWrites=true&w=majority`
)};



module.exports = connectDB;