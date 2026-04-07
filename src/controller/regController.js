const db=require('../config/db')
const bcrypt = require('bcrypt');
exports.addReg = (req, res) => {

  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;
  const college_name = req.body.college_name;

  // Hash password
  bcrypt.hash(password, 10, (err, hashedPassword) => {

    if (err) {
      return res.status(500).send('Hashing error');
    }

    const sql = `
      INSERT INTO registration 
      (name, email, password, college_name) 
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      sql,
      [name, email, hashedPassword, college_name],
      (err, result) => {
        if (err) {
          console.log('Error inserting user:', err);
          res.status(500).send('Database error');
        } else {
          res.send('Registration successfully!');
        }
      }
    );

  });
};


exports.getReg = (req, res) => {
  const id = req.params.id;
  const sql = `SELECT * FROM registration WHERE id = ${id}`;
  db.query(sql, (err, result) => {
    if (err) {
      console.log('Error fetching student:', err);
      res.status(500).send('Database error');
    } else {
      if (result.length > 0) {
        res.json(result[0]); // return single student
      } else {
        res.status(404).send('Student not found');
      }
    }
  });
};


exports.updateReg= (req, res) => {
  const id = req.params.id;
  const { name, email,password,college_name } = req.body;
  const sql = `UPDATE registration SET name='${name}', email='${email}', password='${password}', college_name='${college_name}' WHERE id=${id}`;
  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).send('Update error');
    } else {
      res.send('Student updated');
    }
  });
};

exports.deleteReg = (req, res) => {
  const id = req.params.id;
  const sql = `DELETE FROM registration WHERE id=${id}`;
  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).send('Delete error');
    } else {
      res.send('Student deleted');
    }
  });
};



