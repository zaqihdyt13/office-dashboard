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

const findAllUsers = async () => {
  const query = `
    SELECT
      u.id,
      u.name,
      u.email,
      u.is_active,
      u.created_at,
      u.updated_at,

      COALESCE(
        (
          SELECT json_agg(up.permission ORDER BY up.permission)
          FROM user_permissions up
          WHERE up.user_id = u.id
        ),
        '[]'::json
      ) AS permissions,

      COALESCE(
        (
          SELECT json_agg(
            json_build_object(
              'id', o.id,
              'name', o.name
            )
            ORDER BY o.name
          )
          FROM user_office_scopes uos
          JOIN offices o ON o.id = uos.office_id
          WHERE uos.user_id = u.id
        ),
        '[]'::json
      ) AS offices

    FROM users u
    ORDER BY u.created_at DESC
  `;

  const result = await pool.query(query);

  return result.rows;
};

const findUserById = async (userId) => {
  const query = `
    SELECT id, name, email, is_active
    FROM users
    WHERE id = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [userId]);

  return result.rows[0] || null;
};

const findUserByEmail = async (email) => {
  const query = `
    SELECT id
    FROM users
    WHERE email = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [email]);

  return result.rows[0] || null;
};

const findExistingOfficeIds = async (client, officeIds) => {
  const query = `
    SELECT id
    FROM offices
    WHERE id = ANY($1::UUID[])
  `;

  const result = await client.query(query, [officeIds]);

  return result.rows.map((row) => row.id);
};

const createUser = async (client, userData) => {
  const query = `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, is_active, created_at, updated_at
  `;

  const values = [userData.name, userData.email, userData.passwordHash];

  const result = await client.query(query, values);

  return result.rows[0];
};

const setUserPermissions = async (client, userId, permissions) => {
  const query = `
    INSERT INTO user_permissions (user_id, permission)
    SELECT $1, UNNEST($2::VARCHAR[])
  `;

  await client.query(query, [userId, permissions]);
};

const updateUser = async (client, userId, userData) => {
  const query = `
    UPDATE users
    SET
      name = CASE
        WHEN $2::BOOLEAN THEN $3
        ELSE name
      END,
      email = CASE
        WHEN $4::BOOLEAN THEN $5
        ELSE email
      END,
      password_hash = CASE
        WHEN $6::BOOLEAN THEN $7
        ELSE password_hash
      END,
      is_active = CASE
        WHEN $8::BOOLEAN THEN $9
        ELSE is_active
      END,
      updated_at = NOW()
    WHERE id = $1
    RETURNING id, name, email, is_active, created_at, updated_at
  `;

  const values = [
    userId,
    userData.name !== undefined,
    userData.name ?? null,
    userData.email !== undefined,
    userData.email ?? null,
    userData.passwordHash !== undefined,
    userData.passwordHash ?? null,
    userData.isActive !== undefined,
    userData.isActive ?? null,
  ];

  const result = await client.query(query, values);

  return result.rows[0] || null;
};

const deactivateUser = async (client, userId) => {
  const query = `
    UPDATE users
    SET is_active = FALSE, updated_at = NOW()
    WHERE id = $1
    RETURNING id, name, email, is_active
  `;

  const result = await client.query(query, [userId]);

  return result.rows[0] || null;
};

const activateUser = async (client, userId) => {
  const query = `
    UPDATE users
    SET is_active = TRUE, updated_at = NOW()
    WHERE id = $1
    RETURNING id, name, email, is_active
  `;

  const result = await client.query(query, [userId]);

  return result.rows[0] || null;
};

const deleteUser = async (client, userId) => {
  const query = `
    DELETE FROM users
    WHERE id = $1
    RETURNING id, name, email
  `;

  const result = await client.query(query, [userId]);

  return result.rows[0] || null;
};

const setUserOfficeScopes = async (client, userId, officeIds) => {
  const query = `
    INSERT INTO user_office_scopes (user_id, office_id)
    SELECT $1, UNNEST($2::UUID[])
  `;

  await client.query(query, [userId, officeIds]);
};

const replaceUserPermissions = async (client, userId, permissions) => {
  await client.query("DELETE FROM user_permissions WHERE user_id = $1", [userId]);

  await setUserPermissions(client, userId, permissions);
};

const replaceUserOfficeScopes = async (client, userId, officeIds) => {
  await client.query("DELETE FROM user_office_scopes WHERE user_id = $1", [userId]);

  await setUserOfficeScopes(client, userId, officeIds);
};

export default {
  findPermissionsByUserId,
  findAllUsers,
  findUserById,
  findUserByEmail,
  findExistingOfficeIds,
  createUser,
  updateUser,
  deactivateUser,
  activateUser,
  deleteUser,
  setUserPermissions,
  setUserOfficeScopes,
  replaceUserPermissions,
  replaceUserOfficeScopes,
};
