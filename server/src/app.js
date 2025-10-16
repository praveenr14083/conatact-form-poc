import express from "express";
import cors from "cors";
import contactRoutes from "./modules/contact/routes/contact.route.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/contact", contactRoutes);

export default app;
