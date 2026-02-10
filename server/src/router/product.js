const express = require("express");
const { User } = require("../model/auth");
const bcrypt = require('bcrypt');
const { AuthMiddleware } = require("../middleware/auth");
const { Product } = require("../model/products");
const productRouter = express.Router();

// Middleware to optionally authenticate user (doesn't block if no token)
const OptionalAuthMiddleware = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (token) {
            const jwt = require('jsonwebtoken');
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            const user = await User.findById(decoded.id);
            if (user) {
                req.user = user;
            }
        }
    } catch (error) {
        // Silently fail, just don't set user
    }
    next();
};

productRouter.get("/getAllProducts", OptionalAuthMiddleware, async (req, res) => {
    try {
        const { user } = req;
        let products;

        // If super-admin, show all products
        if (user && user.role === 'super-admin') {
            products = await Product.find({}).populate('userId', 'name email');
        } 
        // If admin, show only their products
        else if (user && user.role === 'admin') {
            products = await Product.find({ userId: user._id }).populate('userId', 'name email');
        } 
        // For regular users, show all products (for viewing in shop)
        else {
            products = await Product.find({}).populate('userId', 'name email');
        }

        res.send({ message: "Product data fetched successfully", products });

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
});

productRouter.get("/getAdminProducts", AuthMiddleware, async (req, res) => {
    try {
        const { user } = req;

        if (!user) {
            throw new Error("Unauthorized - User not found");
        }

        if (user.role !== 'admin' && user.role !== 'super-admin') {
            throw new Error("Unauthorized - Only admins can access this");
        }

        let products;
        if (user.role === 'super-admin') {
            products = await Product.find({}).populate('userId', 'name email');
        } else {
            products = await Product.find({ userId: user._id }).populate('userId', 'name email');
        }

        res.send({ message: "Admin products fetched successfully", products });

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
});

productRouter.get("/getProduct/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id).populate('userId', 'name email');

        if (!product) {
            throw new Error("Product not found");
        }

        res.send({ message: "Product fetched successfully", product });

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });

    }
})

productRouter.post("/addProduct", AuthMiddleware, async (req, res) => {
    try {
        const {user} = req;

        if (!user || (user.role !== 'admin' && user.role !== 'super-admin')) {
            throw new Error("Unauthorized - Only admins can add products");
        }

        const { name, description, price, category, imageUrl, inStock } = req.body;
        const product = await Product(
            {
                name,
                description,
                price,
                category,
                imageUrl,
                inStock,
                userId: user._id
            }
        );

        await product.save();
        res.send({ message: "Products added successfully", product })
            ;
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

productRouter.delete('/deleteProduct/:id', AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { user } = req;

        const product = await Product.findById(id);

        if (!product) {
            throw new Error("Product not found");
        }

        // Check authorization: Super-admin can delete any product, regular admin only their own
        if (user.role !== 'super-admin' && product.userId.toString() !== user._id.toString()) {
            throw new Error("Unauthorized - You can only delete your own products");
        }

        const deletedProduct = await Product.findByIdAndDelete(id);

        res.send({ message: "Product deleted successfully", product: deletedProduct });
    } catch (error) {
            res.status(400).send({ message: "BAD REQUEST", error: error.message });

    }
})

productRouter.patch('/updateProduct/:id', AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const { user } = req;

        const product = await Product.findById(id);

        if (!product) {
            throw new Error("Product not found");
        }

        // Check authorization: Super-admin can update any product, regular admin only their own
        if (user.role !== 'super-admin' && product.userId.toString() !== user._id.toString()) {
            throw new Error("Unauthorized - You can only update your own products");
        }

     const updatedProduct = await Product.findByIdAndUpdate(id, data, { new: true });

        res.send({ message: "Product updated successfully" , product: updatedProduct});

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

module.exports = {
    productRouter
}




