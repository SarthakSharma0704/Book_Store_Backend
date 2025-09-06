const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
// const kuchbhi = require('./routes/kuchbhi');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI, {}).then(() => {
    console.log("MongoDb connected");
}).catch((err) => {
    console.error("Error connecting to MongoDb", err);
});

const app = express();
app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log(`Port Running on ${process.env.PORT}`);
});

// app.use('/api', kuchbhi);