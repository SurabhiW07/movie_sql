const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL Database");
    }
});

// GET all movies
app.get('/movies', (req, res) => {
    db.query("SELECT * FROM movie", (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

// ADD movie
app.post('/movies', (req, res) => {
    const { title, director, release_year, genre, rating } = req.body;

    const sql = "INSERT INTO movie (title, director, release_year, genre, rating) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [title, director, release_year, genre, rating], (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.send("Movie added successfully");
        }
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
