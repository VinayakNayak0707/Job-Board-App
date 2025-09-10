require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const jobRoutes = require('./routes/jobs'); // ✅ This works if Step 1 is correct

const app = express();
app.use(express.json());

// ✅ Correct usage
app.use('/api/jobs', jobRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ DB Connection Error:', err);
  });
