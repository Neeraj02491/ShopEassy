import user from "../models/user.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import sendWelcomeEmail from "../utils/sendWelcomeEmail.js";


// signup user
export const signupUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // check if user already exists

        const userExists = await user.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User aleady exists" });
        }

        // Hash password 

        const hashPassword = await bcrypt.hash(password, 10);

        // create user 

        const newUser = await user.create({
            name,
            email,
            password: hashPassword
        });
        // Send welcome email
        try {
            await sendWelcomeEmail(newUser.name, newUser.email);
            console.log("Welcome email sent successfully!");
        } catch (error) {
            console.log("Welcome email failed:", error.message);
        }

        res.json({ message: "User registered successfully" });

    } catch (error) {
        res.status(500).json({ message: " server error", error });
    }
}

//Login user

export const loginUser = async (req, res) => {
    try {

        // check if user exists
        const { email, password } = req.body;
        const User = await user.findOne({ email });
        if (!User) {
            return res.status(400).json({ message: "User not found" });
        }

        // compare password
        const match = await bcrypt.compare(password, User.password);
        if (!match) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // generate  jwt  token
        const token = jwt.sign(
            { id: User._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: User._id,
                name: User.name,
                email: User.email,
                role: User.role
            }
        })

    } catch (error) {
        res.status(500).json({ message: " server error", error });
    }
}


// Get all users
export const getUsers = async (req, res) => {
    try {
        const users = await user.find().select("-password");

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error
        });
    }
};