import "dotenv/config";
import express from "express";
import logger from "./middlewares/logger.middleware.js";
import manageUserRoutes from "./routes/manage_users.routes.js";
import adminAuthRoutes from "./routes/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import userAuthRoutes from "./routes/user.routes.js";

const app = express();

app.use(logger());

app.use(express.json());

app.use("/auth/admin", adminAuthRoutes);
app.use("/auth", userAuthRoutes);
app.use("/manage-users", manageUserRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
