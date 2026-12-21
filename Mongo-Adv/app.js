
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();
const userModel = require("./models/user");

const PORT = process.env.PORT || 3000;

// Middleware
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.render("index");
});

// Read all users
app.get("/read", async (req, res) => {
    try {
        const users = await userModel.find();
        res.render("read", { users });
    } catch (error) {
        console.error("Error fetching users:", error.message);
        res.status(500).send("Failed to fetch users.");
    }
});

app.get("/edit/:userid", async (req, res) => {
    let user = await userModel.findOne({ _id: req.params.userid }, )
    res.render("edit", { user});
});

app.post("/update/:userid", async (req, res) => {
    let {name, email, image} = req.body;
    let user = await userModel.findOneAndUpdate({ _id: req.params.userid }, {name, email, image} )
    res.redirect('/read');
});

// Delete a user
app.get("/delete/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).send("Invalid user ID.");
        }

        await userModel.findByIdAndDelete(req.params.id);
        res.redirect("/read");
    } catch (error) {
        console.error("Error deleting user:", error.message);
        res.status(500).send("Failed to delete user.");
    }
});

// Create a user
app.post("/create", async (req, res) => {
    try {
        const { name, email, image } = req.body;

        if (!name?.trim() || !email?.trim()) {
            return res.status(400).send("Name and email are required.");
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check if user already exists
        const existingUser = await userModel.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).send(
                "User with this email already exists!"
            );
        }

        // Create a new user
        await userModel.create({
            name: name.trim(),
            email: normalizedEmail,
            image: image?.trim() || ""
        });

        res.redirect("/read");

    } catch (error) {
        console.error("Error creating user:", error.message);

        // Handle duplicate key errors
        if (error.code === 11000) {
            return res.status(409).send(
                "This email is already registered!"
            );
        }

        res.status(500).send("Failed to create user.");
    }
});
// Connect to MongoDB and then start the server
async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing from your .env file.");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Atlas Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Database Connection Failed:", error.message);
        process.exit(1);
    }
}

startServer();