const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

app.get('/api/test-db', async (req, res) => {
    try {
        const result = await require('./config/db').query('SELECT NOW()');
        res.json({ message: 'Database connected successfully', time: result.rows[0].now });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database connection failed', error: error.message });
    }
});

app.get('/', (req, res) => {
    res.send('Netflix Clone API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
