import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import componentLibraryRoutes from "./routes/component-library.routes.js";
import userRoutes from "./routes/user.routes.js";
import officeRoutes from "./routes/office.routes.js";
import notFound from "./middleware/not-found.js";
import errorHandler from "./middleware/error-handler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Office Dashboard API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/component-library", componentLibraryRoutes);
app.use("/api/users", userRoutes);
app.use("/api/offices", officeRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
