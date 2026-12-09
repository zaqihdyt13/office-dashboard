import pool from "../config/database.js";
import authRepository from "../repositories/auth.repository.js";

try {
  const user = await authRepository.findUserByEmail("admin@example.com");

  if (!user) {
    console.log("User not found");
  } else {
    console.log("User found:");
    console.log({
      id: user.id,
      name: user.name,
      email: user.email,
      is_active: user.is_active,
      has_password_hash: Boolean(user.password_hash),
    });
  }
} catch (error) {
  console.error("Repository test failed:", error.message);
} finally {
  await pool.end();
}
