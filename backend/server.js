const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const courtRoutes = require('./routes/courts');
const coachRoutes = require('./routes/coaches');
const bookingRoutes = require('./routes/bookings');

app.use('/api/courts', courtRoutes);
app.use('/api/coaches', coachRoutes);
app.use('/api/bookings', bookingRoutes);

mongoose.connect(process.env.MONGO_URI);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));












//mongoose.connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// }).then(() => console.log('MongoDB Connected'))
//   .catch(err => console.log(err));