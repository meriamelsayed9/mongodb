import express from "express";

import { connectDB } from "./DB/connection.db.js";
import { userController, noteController } from "./modules/index.js";
import { globalErrorHandling } from "./middleware/index.js";

import { PORT } from "./config.js";

const app = express();

app.use(express.json());


app.all("/", (req, res) => {
    return res.status(200).json({
        message: "Welcome to BE API 🌸"
    });
});


app.use("/users", userController);

app.use("/notes", noteController);


app.all("{/*dummy}", (req, res) => {
    return res.status(404).json({
        message: "Invalid application routing"
    });
});


app.use(globalErrorHandling);


connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});