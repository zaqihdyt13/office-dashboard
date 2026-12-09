import argon2 from "argon2";
import pool from "../config/database.js";
import userRepository from "../repositories/user.repository.js";

const getAllUsers = async () => {
  return userRepository.findAllUsers();
};

const createUser = async (userData) => {
  const existingUser = await userRepository.findUserByEmail(userData.email);

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await argon2.hash(userData.password);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const existingOfficeIds = await userRepository.findExistingOfficeIds(client, userData.officeIds);

    if (existingOfficeIds.length !== userData.officeIds.length) {
      const error = new Error("One or more office IDs are invalid");
      error.statusCode = 400;
      throw error;
    }

    const user = await userRepository.createUser(client, {
      name: userData.name,
      email: userData.email,
      passwordHash,
    });

    await userRepository.setUserPermissions(client, user.id, userData.permissions);

    await userRepository.setUserOfficeScopes(client, user.id, userData.officeIds);

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const updateUser = async (userId, userData) => {
  const existingUser = await userRepository.findUserById(userId);

  if (!existingUser) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  if (userData.email && userData.email !== existingUser.email) {
    const emailUser = await userRepository.findUserByEmail(userData.email);

    if (emailUser) {
      const error = new Error("Email is already registered");
      error.statusCode = 409;
      throw error;
    }
  }

  const updatedUserData = { ...userData };

  if (updatedUserData.password !== undefined) {
    updatedUserData.passwordHash = await argon2.hash(updatedUserData.password);
    delete updatedUserData.password;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    if (userData.officeIds !== undefined) {
      const existingOfficeIds = await userRepository.findExistingOfficeIds(client, userData.officeIds);

      if (existingOfficeIds.length !== userData.officeIds.length) {
        const error = new Error("One or more office IDs are invalid");
        error.statusCode = 400;
        throw error;
      }
    }

    const user = await userRepository.updateUser(client, userId, updatedUserData);

    if (userData.permissions !== undefined) {
      await userRepository.replaceUserPermissions(client, userId, userData.permissions);
    }

    if (userData.officeIds !== undefined) {
      await userRepository.replaceUserOfficeScopes(client, userId, userData.officeIds);
    }

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const deactivateUser = async (userId) => {
  const existingUser = await userRepository.findUserById(userId);

  if (!existingUser) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const user = await userRepository.deactivateUser(client, userId);

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const activateUser = async (userId) => {
  const existingUser = await userRepository.findUserById(userId);

  if (!existingUser) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const user = await userRepository.activateUser(client, userId);

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const deleteUser = async (userId) => {
  const existingUser = await userRepository.findUserById(userId);

  if (!existingUser) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const user = await userRepository.deleteUser(client, userId);

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export default { 
  getAllUsers, 
  createUser, 
  updateUser, 
  deactivateUser, 
  activateUser,
  deleteUser, };
