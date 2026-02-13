const express = require('express');
const app = express();

const apiRoutes = require('./routes');
const errorHandler = require("./middleware/errorMiddleware");

app.use(express.json()); // To read POST data

// Routes
app.use('/api', apiRoutes);

// ⭐ Global Error Handler (Must be last)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/api/products`);
});
