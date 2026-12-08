import express from "express";
import User from "../models/user.js";
import wrapAsync from "../utils/wrapAsync.js";
import passport from "passport";

const router = express.Router();

// route handler for registering the user
router.post("/signup", wrapAsync(async(req, res, next) => {
    let {username, email, password} = req.body.user;
    
    const newUser = new User({email, username});
    const registeredUser = await User.register(newUser, password);

    // after the user has signed in, login the user
    req.login(registeredUser, (err) => {
        if(err) {
            return next(err);
        }

        return res.status(201).json(
            { user : {
                username : req.user.username,
                email : req.user.email,
                _id : req.user._id
            }}
        );
    });
}));

// route handler for authenticating the user
router.post("/login", 
    passport.authenticate("local"),
    wrapAsync(async(req, res) => {
        return res.status(200).json(
            { user : {
                username : req.user.username,
                email : req.user.email,
                _id : req.user._id
            }}
        );
    })
);

// route handler to logout user
router.post("/logout", (req, res, next) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
    });
    return res.status(200).json({success: "You Logged out successfully"});
});

// route handler to check if the user is authenticated or not
router.get("/api/curr-user", (req, res) => {
    return res.json(
        {user : req.isAuthenticated() ? 
            {
                username : req.user.username,
                email : req.user.email,
                _id : req.user._id
            } : null
        }
    );
});

export default router;