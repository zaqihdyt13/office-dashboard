import pool from "../config/database.js";

const findAllOffices = async () => {
  const query = `
    SELECT id, name
    FROM offices
    ORDER BY name ASC
  `;

  const result = await pool.query(query);

  return result.rows;
};

export default { findAllOffices };
