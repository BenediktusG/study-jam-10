import express from "express";
import noteRoutes from "./routes/note-routes.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/notes", noteRoutes);

app.listen(3000, () => console.log("API running on port 3000"));
