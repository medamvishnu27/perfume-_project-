import mongoose from 'mongoose';
import dotenv from 'dotenv';
import csvtojson from 'csvtojson';
import fs from 'fs';
import Product from './models/Product.js';

dotenv.config();

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('Failed to connect to MongoDB Atlas', err));

// Import Data Function
const importData = async () => {
  try {
    const products = await csvtojson().fromFile('./data/products.csv');
    await Product.insertMany(products);

    console.log('CSV Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error while importing data:', error.message);
    process.exit(1);
  }
};

importData();
