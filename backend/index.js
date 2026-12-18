import express from "express";
import cors from "cors";

import dashboardRouter  from "./src/routes/dashboard.routes.js"
import usersRoutes from "./src/routes/users.routes.js";
import { errorHandler } from "./src/middleware/error.middleware.js";


const app = express();
const port = process.env.PORT || 3000;

app.use(cors()); // Permite que el navegador se conecte sin bloqueos
app.use(express.json());

app.use("/dashboard", dashboardRouter);
app.use("/users", usersRoutes);

// Red de seguridad global (siempre debajo de las rutas)
app.use(errorHandler);

app.listen(port, () => {
  console.log("example " + port);
});
