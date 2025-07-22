const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',        // เปลี่ยนเป็น user ของคุณ
  password: '',        // เปลี่ยนเป็นรหัสผ่านของคุณ
  database: 'projectdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;