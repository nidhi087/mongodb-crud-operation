const express = require('express');
const app = express();

const connectDB = require('./config/db');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorMiddleware');

// Connect to MongoDB
connectDB();

app.use(express.json());

// Routes
app.use('/api', apiRoutes);

// Global Error Handler (must be last)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
