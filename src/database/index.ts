import mysql from "mysql2/promise";

const getEnv = (name: string) => {
  const value = process.env[name];
  if (value === undefined) throw new Error(`Missing env: ${name}`);
  return value;
};

const host = getEnv("MYSQL_HOST");
const port = Number(getEnv("MYSQL_PORT"));
const user = getEnv("MYSQL_USER");
const password = getEnv("MYSQL_PASSWORD");
const database = getEnv("MYSQL_DB");

export const PORT = Number(getEnv("PORT"));
export const BASE_URL = getEnv("BASE_URL");

export const db = mysql.createPool({ host, port, user, password, database });

export async function initDb() {
  const conn = await mysql.createConnection({ host, port, user, password });
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
  await conn.end();

  await db.query(`
    CREATE TABLE IF NOT EXISTS links (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      alias VARCHAR(10) NOT NULL UNIQUE,
      url TEXT NOT NULL,
      clicks INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}