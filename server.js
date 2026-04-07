const express = require('express'); // Import Express
const cors = require('cors');       // Import CORS
require('./src/config/db');              // Import database connection (MySQL)
const regRoutes=require('./src/routes/regRoutes')
const loginRoutes=require('./src/routes/loginRoutes');
const protectedRoutes=require('./src/routes/protectedRoutes');
// Create Express app
const app = express();

const PORT = 3000;                   // Port number

// Middleware
app.use(cors());                     // Enable CORS
app.use(express.json());             // Parse JSON bodies

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to Node + MySQL API');
});

app.use('/api/reg',regRoutes);
app.use('/api/login',loginRoutes);
app.use('/api/profile',protectedRoutes)


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
