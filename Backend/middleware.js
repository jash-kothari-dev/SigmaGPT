import Thread from "./models/Thread.js";

// middleware to check whether the user is logged in or not
export const isLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()) {
        return res.status(401).json({error: "You must login to perform this action"});
    }
    
    next();
};

// middleware to check => user trying to perform an action is authorized to perform the action or not
export const isUser = async (req, res, next) => {
    const {threadId} = req.params;
    const thread = await Thread.findOne({threadId});

    if(!thread) {
        return res.status(404).json({error : "Thread not found"});
    }

    if(!thread.user.equals(req.user._id)) {
        return res.status(403).json({error : "You are not authorized to access this"});
    }

    next();
};