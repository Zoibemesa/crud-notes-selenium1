import express from "express";
import cors from "cors";

import noteRoutes from "./routes/noteRoutes.js";
import loginRoutes from "./routes/loginRoutes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/notes", noteRoutes);
app.use("/api/login", loginRoutes);

app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});
