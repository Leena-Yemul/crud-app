const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db=require('../config/db')
require('dotenv').config()

exports.login = (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  const sql = `SELECT * FROM registration WHERE email = ?`;
  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    // Check user exists
    if (result.length === 0) {
      return res.status(404).send('Email not found');
    }
    const user = result[0];
    // Compare password
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        return res.status(500).send('Compare error');
      }

      if (!isMatch) {
        return res.status(401).send('Invalid password');
      }
      // Generate token
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email
        },
        process.env.JWT_SECRET,
        {
          expiresIn: process.env.JWT_EXPIRES_IN
        }
      );
      res.json({
        message: "Login successful",
        token: token
      });
    });

  });
};

