// server.js

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const port = 3001;

// ======================================================
// 1. MIDDLEWARE
// ======================================================
app.use(cors());
app.use(express.json());

// ======================================================
// 2. DATABASE CONNECTION
// ======================================================
const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'studentdata_db',
    port: 3306
});

db.connect(err => {
    if (err) {
        console.error('❌ MySQL connection error:', err);
        return;
    }
    console.log('✅ Connected to MySQL (studentdata_db)');
});

// ======================================================
// 3. TABLE CREATION (ADMIN USERS)
// ======================================================
db.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
    ) ENGINE=InnoDB;
`);

// ======================================================
// 4. ADMIN SIGNUP
// ======================================================
app.post('/api/auth/signup', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        return res.status(400).json({ error: 'Username and password required' });

    try {
        const hash = await bcrypt.hash(password, 10);
        db.query(
            'INSERT INTO admin_users (username, password) VALUES (?, ?)',
            [username, hash],
            err => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY')
                        return res.status(409).json({ error: 'Username already exists' });
                    return res.status(500).json({ error: 'Signup failed' });
                }
                res.status(201).json({ message: 'Signup successful' });
            }
        );
    } catch (e) {
        res.status(500).json({ error: 'Signup failed' });
    }
});

// ======================================================
// 5. ADMIN LOGIN
// ======================================================
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;

    db.query(
        'SELECT * FROM admin_users WHERE username = ? LIMIT 1',
        [username],
        async (err, results) => {
            if (err) return res.status(500).json({ error: 'Login failed' });
            if (results.length === 0)
                return res.status(401).json({ error: 'Invalid credentials' });

            const admin = results[0];
            const ok = await bcrypt.compare(password, admin.password);

            if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

            res.json({ message: 'Login successful', admin });
        }
    );
});

// ======================================================
// 6. GET ALL STUDENTS
// ======================================================
app.get('/api/students', (req, res) => {
    const sql = 'SELECT * FROM students ORDER BY internal_id DESC';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send('Database error');
        res.json(results);
    });
});

// ======================================================
// 7. CREATE STUDENT
// ======================================================
app.post('/api/students', (req, res) => {
    const { name, place, phone } = req.body;

    const sql = 'INSERT INTO students (name, place, phone) VALUES (?, ?, ?)';
    db.query(sql, [name, place, phone], (err, result) => {
        if (err) return res.status(500).json({ error: 'Insert failed' });

        res.status(201).json({
            message: 'Student created successfully',
            id: result.insertId
        });
    });
});

// ======================================================
// 8. GET SINGLE STUDENT
// ======================================================
app.get('/api/students/:studentid', (req, res) => {
    const studentId = req.params.studentid;

    const sql = `
        SELECT student_id, internal_id, name, place, phone 
        FROM students 
        WHERE student_id = ? OR internal_id = ?
        LIMIT 1
    `;

    db.query(sql, [studentId, studentId], (err, results) => {
        if (err) return res.status(500).send('Database error');
        if (results.length === 0) return res.status(404).send('Student not found');

        res.json(results[0]);
    });
});

// ======================================================
// 9. UPDATE STUDENT
// ======================================================
app.put('/api/students/:studentid', (req, res) => {
    const studentId = req.params.studentid;
    const { name, place, phone } = req.body;

    const sql = `
        UPDATE students 
        SET name = ?, place = ?, phone = ?
        WHERE student_id = ? OR internal_id = ?
    `;

    db.query(sql, [name, place, phone, studentId, studentId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Update failed' });
        if (result.affectedRows === 0)
            return res.status(404).json({ message: 'Student not found' });

        res.json({ message: 'Student updated successfully' });
    });
});

// ======================================================
// 10. DELETE STUDENT
// ======================================================
app.delete('/api/students/:studentid', (req, res) => {
    const studentId = req.params.studentid;

    const sql = 'DELETE FROM students WHERE student_id = ? OR internal_id = ?';

    db.query(sql, [studentId, studentId], (err, result) => {
        if (err) return res.status(500).json({ error: 'Delete failed' });

        if (result.affectedRows === 0)
            return res.status(404).json({ message: 'Student not found' });

        res.json({ message: 'Student deleted successfully' });
    });
});

// ======================================================
// 11. USER SIGNUP
// ======================================================
app.post('/api/auth/usersignup', async (req, res) => {
    const { username, password } = req.body;

    try {
        const hash = await bcrypt.hash(password, 10);

        db.query(
            'INSERT INTO users (username, password) VALUES (?, ?)',
            [username, hash],
            err => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY')
                        return res.status(409).json({ error: 'Username exists' });
                    return res.status(500).json({ error: 'Signup failed' });
                }
                res.status(201).json({ message: 'Signup successful' });
            }
        );
    } catch (e) {
        res.status(500).json({ error: 'Signup failed' });
    }
});

// ======================================================
// 12. USER LOGIN (FIXED TO RETURN USER DATA)
// ======================================================
app.post('/api/auth/userlogin', async (req, res) => {
    const { username, password } = req.body;

    db.query(
        'SELECT * FROM users WHERE username = ? LIMIT 1',
        [username],
        async (err, results) => {
            if (err) return res.status(500).json({ error: 'Login failed' });
            if (results.length === 0)
                return res.status(401).json({ error: 'Invalid credentials' });

            const user = results[0];
            const ok = await bcrypt.compare(password, user.password);

            if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

            // ✔ Return full user details
            res.json({
                message: 'Login successful',
                user: {
                    id: user.id,
                    username: user.username,
                    full_name: user.full_name,
                    email: user.email
                }
            });
        }
    );
});

// ======================================================
// 13. GET USER PROFILE BY ID
// ======================================================
app.get('/api/profile/:id', (req, res) => {
    const userId = req.params.id;

    const sql = `SELECT id, username FROM users WHERE id = ?`;

    db.query(sql, [userId], (err, result) => {
        if (err) {
            console.log("DB Error:", err);
            return res.status(500).json({ message: 'Database error' });
        }
        if (result.length === 0)
            return res.status(404).json({ message: 'User not found' });

        res.json(result[0]);
    });
});



// ======================================================
// CHANGE PASSWORD
// ======================================================
app.put("/api/change-password/:id", async (req, res) => {
    const { id } = req.params;
    const { oldPass, newPass } = req.body;

    // Get user
    db.query("SELECT * FROM users WHERE id = ?", [id], async (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (result.length === 0)
            return res.status(404).json({ error: "User not found" });

        const user = result[0];

        // Check old password
        const match = await bcrypt.compare(oldPass, user.password);
        if (!match) return res.status(401).json({ error: "Old password is incorrect" });

        // Hash new password
        const newHash = await bcrypt.hash(newPass, 10);

        // Update password
        db.query(
            "UPDATE users SET password = ? WHERE id = ?",
            [newHash, id],
            (err) => {
                if (err) return res.status(500).json({ error: "Update failed" });
                res.json({ message: "Password updated successfully!" });
            }
        );
    });
});


// ======================================================
// 14. START SERVER
// ======================================================
app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});
