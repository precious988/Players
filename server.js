require('dotenv').config();
const playerRouter = require('./routes/players')
const express = require('express');
const mongoose = require('mongoose');
const PORT = process.env.PORT || 2020;
const app = express();
const db = process.env.db

app.use(express.json())

app.use('/api/v1', playerRouter)

app.listen(PORT, () => {
  mongoose.connect(db).then(() => {
    console.log(`Connection to the database has been established`);
    console.log(`Server is listening to PORT: ${PORT}`);
  }).catch((error) => {
    console.log(`Error connection to database: ${error.message}`);
  })
})