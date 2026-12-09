const express = require('express');
const app = express();

app.use(express.json());

const eventRoutes = require('./routes/eventRoutes');
app.use('/api/events', eventRoutes);

module.exports = app;
const cors = require('cors');
app.use(cors());
