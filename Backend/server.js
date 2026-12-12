// openrouter responses api documentation - https://openrouter.ai/docs/api_reference/responses/overview
// openai responses api documentation - https://developers.openai.com/api/reference/responses/overview

import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import authRoutes from "./routes/user.js";
import ExpressError from "./utils/ExpressError.js";
import session from 'express-session';
import passport from "passport";
import LocalStrategy from "passport-local";
import passportLocalMongoose from "passport-local-mongoose";
import User from "./models/user.js";

const app = express();
const PORT = 8080;

const connectToDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
}
connectToDB()
        .then(() => console.log("Connected to Database!"))
        .catch((err) => console.log("Failed to connect to Database", err));

app.use(express.json());    // it will parse the incoming request
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

const sessionOptions = {
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,  // expiry-date of cookie
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true, // prevent from cross-scripting attack
    },
}

app.use(session(sessionOptions));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use("/api", chatRoutes);
app.use("/api", authRoutes);

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page not found!"));
});

// error handling middleware
app.use((err, req, res, next) => {
    let {statusCode = 500, message = "Something went wrong"} = err;
    res.status(statusCode).json({error : message});
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});