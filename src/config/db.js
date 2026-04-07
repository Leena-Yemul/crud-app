const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Leena@09102002',     // keep empty 
  database: 'college' // create this DB in MYsql
});
connection.connect((err) => {
  if (err) {
    console.log('DB connection failed:', err);
  } else {
    console.log('Connected to MySQL database');
  }
});
module.exports = connection;
