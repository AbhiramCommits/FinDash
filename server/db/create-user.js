// Usage: node db/create-user.js <username> <password> <admin|analyst|viewer>
require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./pool');

async function main() {
  const [username, password, role] = process.argv.slice(2);
  if (!username || !password || !role) {
    throw new Error('Usage: node db/create-user.js <username> <password> <admin|analyst|viewer>');
  }
  const hash = await bcrypt.hash(password, 10);
  await pool.query('INSERT INTO users (username, password_hash, role) VALUES ($1, $2, $3)', [username, hash, role]);
  console.log(`Created ${username} (${role})`);
}

main()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
