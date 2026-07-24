const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/user-account")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({

    name: String,
    email: String,
    interests: String

});

const User = mongoose.model("user", userSchema);

// Serve HTML
app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});

// Serve Profile Picture
app.get("/profile-picture", (req, res) => {

    const img = fs.readFileSync(path.join(__dirname, "profile-1.jpg"));

    res.writeHead(200, {

        "Content-Type": "image/jpeg"

    });

    res.end(img, "binary");

});

// Get Profile
app.get("/profile", async (req, res) => {

    let user = await User.findOne();

    // Insert default user if collection is empty
    if (!user) {

        user = await User.create({

            name: "Anna Smith",
            email: "anna.smith@example.com",
            interests: "Coding"

        });

    }

    res.json(user);

});

// Update Profile
app.post("/profile", async (req, res) => {

    const { name, email, interests } = req.body;

    let user = await User.findOne();

    if (user) {

        user.name = name;
        user.email = email;
        user.interests = interests;

        await user.save();

    }

    res.json({

        message: "Profile Updated Successfully"

    });

});

app.listen(3000, () => {

    console.log("Server running on http://localhost:3000");

});
/* test comment */