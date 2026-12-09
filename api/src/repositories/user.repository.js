import pool from "../config/database.js";

const findPermissionsByUserId = async (userId) => {
  const query = `
        SELECT permission
        FROM user_permissions
        WHERE user_id = $1
        ORDER BY permission
    `;

  const result = await pool.query(query, [userId]);

  return result.rows.map((row) => row.permission);
};

export default { findPermissionsByUserId };
