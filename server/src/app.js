const express = require('express');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const connectDB = require('./config/database');
const {authRouter} = require('./router/auth.js');
const { productRouter } = require('./router/product.js');
const { User } = require('./model/auth');
const cors = require('cors');
const { AuthMiddleware } = require('./middleware/auth.js');

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());


app.use('/products', productRouter);
app.use('/auth', authRouter);




const port = process.env.PORT || 5000;



connectDB().then(async () => {
    console.log("Database connected successfully");
    
    // Create Super Admin if doesn't exist
    try {
        const superAdminEmail = "mahsan@gmail.com";
        const existingSuperAdmin = await User.findOne({ email: superAdminEmail });

        if (!existingSuperAdmin) {
            const hashedPassword = await bcrypt.hash("Mahsan&&789", 10);
            const superAdmin = new User({
                name: "Super Admin",
                email: superAdminEmail,
                password: hashedPassword,
                gender: "other",
                age: 30,
                role: "super-admin"
            });
            await superAdmin.save();
            console.log(`✅ Super Admin account created: ${superAdminEmail}`);
        }
    } catch (error) {
        console.error("Error creating super admin:", error.message);
    }
    
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

}).catch((err) => {
    console.log("Database connection failed", err);
});