import express from "express";

import usersRoutes from "./src/routes/users.routes.js";

const app = express();
const port = process.env.PORT || 3000;

// 1. Middleware obligatorio para leer datos JSON enviados por POST
app.use(express.json());

app.use("/users", usersRoutes);

app.listen(port, () => {
  console.log("example " + port);
});
