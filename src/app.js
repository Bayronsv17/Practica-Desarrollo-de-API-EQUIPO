import express from "express";
import userRoutes from "./routes/users.routes.js";
import languageRoutes from "./routes/lang.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health Check
app.get("/", (req, res) => {
    res.status(200).json({ status: "Tech Stack Hub API Online", version: "1.0.0" });
});

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/languages", languageRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
