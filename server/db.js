const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(express.json());
app.use(cors());

// สร้าง connection pool ไปที่ MySQL
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',        // เปลี่ยนเป็น user ของคุณ
  password: '',        // เปลี่ยนเป็นรหัสผ่านของคุณ
  database: 'projectdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Route: บันทึก Project ใหม่
app.post('/api/projects', (req, res) => {
  console.log('Received projects:', req.body);
  res.json({ success: true });
});

// Route: ดึง Project ทั้งหมด
app.get('/api/projects', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM projects');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'An error occurred while fetching projects.' });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Example of using axios to post data
const postData = async () => {
  const data = { /* your project data */ };
  try {
    const res = await axios.post("http://localhost:5000/api/projects", data);
    console.log('Project created:', res.data);
  } catch (error) {
    console.error('Error posting data:', error);
  }
};

postData();
