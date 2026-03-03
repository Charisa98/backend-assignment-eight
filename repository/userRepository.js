import db from "../config/db.js";
async function getAllUsers() {
  const [rows] = await db.query("SELECT * FROM users");
  return rows;
}

async function getByUuid(uuid) {
  const [rows] = await db.query("SELECT * FROM users WHERE uuid = ?", [uuid]);
  return rows[0];
}

async function createUser(user) {
  const { uuid, name, age, gender, address } = user;

  const [result] = await db.query(
    "INSERT INTO users (uuid, name, age, gender, address) VALUES (?, ?, ?, ?, ?)",
    [uuid, name, age, gender, address],
  );

  const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [
    result.insertId,
  ]);
  return rows[0];
}

async function updateUser(uuid, updates) {
  const { name, age, gender, address } = updates;

  const [result] = await db.query(
    "UPDATE users SET name = ?, age = ?, gender = ?, address = ? WHERE uuid = ?",
    [name, age, gender, address, uuid],
  );

  if (result.affectedRows === 0) return null;

  const [rows] = await db.query("SELECT * FROM users WHERE uuid = ?", [uuid]);
  return rows[0];
}

async function deleteUser(uuid) {
  const [result] = await db.query("DELETE FROM users WHERE uuid = ?", [uuid]);
  if (result.affectedRows === 0) return null;
  return true;
}

export { getAllUsers, getByUuid, createUser, updateUser, deleteUser };
