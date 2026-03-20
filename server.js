// require('dotenv').config();
// const express = require('express');
// const { Pool } = require('pg');
// const cors = require('cors');
// const path = require('path');

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve static files from the current directory
// app.use(express.static(path.join(__dirname)));

// // PostgreSQL connection pool
// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// // Create table if it doesn't exist on startup
// const initDb = async () => {
//   try {
//     await pool.query(`
//       CREATE TABLE IF NOT EXISTS contact_submissions (
//         id SERIAL PRIMARY KEY,
//         name VARCHAR(255) NOT NULL,
//         email VARCHAR(255) NOT NULL,
//         message TEXT NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//       );
//     `);
//     console.log("Database initialized. Table 'contact_submissions' is ready.");
//   } catch (err) {
//     console.error("Error initializing database:", err.message);
//   }
// };

// initDb();

// // POST Route to handle contact form submissions
// app.post('/api/contact', async (req, res) => {
//   const { name, email, message } = req.body;

//   if (!name || !email || !message) {
//     return res.status(400).json({ error: "All fields are required." });
//   }

//   try {
//     const query = 'INSERT INTO contact_submissions(name, email, message) VALUES($1, $2, $3) RETURNING *';
//     const values = [name, email, message];
    
//     // Execute the database insert
//     const result = await pool.query(query, values);
//     res.status(201).json({ success: true, data: result.rows[0] });
//   } catch (err) {
//     console.error("Database error:", err.message);
//     res.status(500).json({ error: "An error occurred while saving the submission." });
//   }
// });

// // Fallback for missing routes (404)
// app.use((req, res) => {
//   res.status(404).sendFile(path.join(__dirname, 'index.html'));
// });

// app.listen(PORT, () => {
//   console.log(`Server is running at http://localhost:${PORT}`);
//   console.log('Update the .env file with your PostgreSQL DATABASE_URL before testing.');
// });
require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get('/api/test', (req, res) => {
  res.json({ success: true, message: 'Backend is working' });
});

const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Database initialized. Table 'contact_submissions' is ready.");
  } catch (err) {
    console.error("Error initializing database:", err.message);
  }
};

app.post('/api/contact', async (req, res) => {
  console.log('Incoming form data:', req.body);

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO contact_submissions(name, email, message) VALUES($1, $2, $3) RETURNING *',
      [name, email, message]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'An error occurred while saving the submission.' });
  }
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, async () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  await initDb();
});