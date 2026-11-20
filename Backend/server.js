// openrouter responses api documentation - https://openrouter.ai/docs/api_reference/responses/overview
// openai responses api documentation - https://developers.openai.com/api/reference/responses/overview

import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import ExpressError from "./utils/ExpressError.js";

const app = express();
const PORT = 8080;

const connectToDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
}
connectToDB()
        .then(() => console.log("Connected to Database!"))
        .catch((err) => console.log("Failed to connect to Database", err));

app.use(express.json());    // it will parse the incoming request
app.use(cors());

app.use("/api", chatRoutes);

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