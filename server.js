const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Census = require('./models/Census');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to local MongoDB
mongoose
  .connect('mongodb://localhost:27017/census_db')
  .then(() => console.log('Connected to MongoDB (census_db)'))
  .catch((err) => console.error('MongoDB connection error:', err));

// 1. DISPLAY: Returns ONLY the 5 required fields in the exact specified order
app.get('/api/census', async (req, res) => {
  try {
    const records = await Census.find().lean();
    const formattedList = records.map((rec) => ({
      _id: rec._id, // needed by React for Edit/Delete actions
      year: rec.year,
      censusTaker: rec.censusTaker,
      numberOfPeople: rec.numberOfPeople,
      state: rec.state,
      city: rec.city,
    }));
    res.json(formattedList);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single record (used to fill the Update form)
app.get('/api/census/:id', async (req, res) => {
  try {
    const record = await Census.findById(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 2. ADD: Create a new Census record
app.post('/api/census', async (req, res) => {
  try {
    const newRecord = await Census.create({
      address: req.body.address,
      city: req.body.city,
      state: req.body.state,
      zip: req.body.zip,
      numberOfPeople: Number(req.body.numberOfPeople),
      year: Number(req.body.year),
      censusTaker: req.body.censusTaker,
    });
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. UPDATE: Modify an existing Census record
app.put('/api/census/:id', async (req, res) => {
  try {
    const updatedRecord = await Census.findByIdAndUpdate(
      req.params.id,
      {
        address: req.body.address,
        city: req.body.city,
        state: req.body.state,
        zip: req.body.zip,
        numberOfPeople: Number(req.body.numberOfPeople),
        year: Number(req.body.year),
        censusTaker: req.body.censusTaker,
      },
      { new: true, runValidators: true }
    );
    if (!updatedRecord) return res.status(404).json({ message: 'Record not found' });
    res.json(updatedRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. DELETE: Remove a Census record
app.delete('/api/census/:id', async (req, res) => {
  try {
    const deletedRecord = await Census.findByIdAndDelete(req.params.id);
    if (!deletedRecord) return res.status(404).json({ message: 'Record not found' });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(5000, () => console.log('API running on http://localhost:5000'));
