import dotenv from "dotenv";
import pg from "pg";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const { Client } = pg;

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const databaseDirectory = resolve(currentDirectory, "../../database");

dotenv.config({
  path: resolve(currentDirectory, "../.env"),
});

const { DB_HOST, DB_PORT, DB_NAME, DB_ADMIN_USER, DB_ADMIN_PASSWORD, DB_PASSWORD } = process.env;

const requiredVariables = {
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_ADMIN_USER,
  DB_ADMIN_PASSWORD,
  DB_PASSWORD,
};

for (const [key, value] of Object.entries(requiredVariables)) {
  if (!value) {
    throw new Error(`Environment variable ${key} is required.`);
  }
}

const client = new Client({
  host: DB_HOST,
  port: Number(DB_PORT),
  database: DB_NAME,
  user: DB_ADMIN_USER,
  password: DB_ADMIN_PASSWORD,
});

const runSqlFile = async (filename) => {
  const filePath = resolve(databaseDirectory, filename);

  const sql = await readFile(filePath, "utf8");

  await client.query(sql);

  console.log(`Successfully executed ${filename}`);
};

const setupDatabase = async () => {
  try {
    console.log("Connecting to PostgreSQL...");

    await client.connect();

    console.log("Connected successfully.");

    await runSqlFile("schema.sql");

    await runSqlFile("permissions.sql");

    const passwordResult = await client.query(
      "SELECT format('ALTER ROLE office_app WITH PASSWORD %L', $1::TEXT) AS statement",
      [DB_PASSWORD],
    );

    await client.query(passwordResult.rows[0].statement);

    console.log("Successfully configured office_app password.");

    await runSqlFile("seed.sql");

    console.log("\nDatabase setup completed successfully.");
  } catch (error) {
    console.error("\nDatabase setup failed:");
    console.error(error.message);

    process.exitCode = 1;
  } finally {
    await client.end();
  }
};

await setupDatabase();
