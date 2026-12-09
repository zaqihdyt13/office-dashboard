import pool from "../config/database.js";
import authService from "../services/auth.service.js";
import jwt from "jsonwebtoken";

try {
  const result = await authService.login({
    email: "admin@example.com",
    password: "Admin123!",
  });

  console.log("Login successful!");
  console.log("User:", result.user);
  console.log("Access token generated:", Boolean(result.accessToken));

  // Verify generated token
  const decoded = jwt.verify(result.accessToken, process.env.JWT_SECRET);

  console.log("Decoded token:", decoded);
} catch (error) {
  console.error("Login failed:");
  console.error({
    message: error.message,
    statusCode: error.statusCode,
  });
} finally {
  await pool.end();
}
