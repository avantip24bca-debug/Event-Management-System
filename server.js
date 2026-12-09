const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const eventRoutes = require('./routes/eventRoutes');
const checkEvents = require('./utils/scheduler');

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.static('client'));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log('DB connection error:', err));

app.use('/api/events', eventRoutes);

// Start scheduler
checkEvents();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
