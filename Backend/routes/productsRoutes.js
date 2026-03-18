// 📁 routes/productsRoutes.js

import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// Fetch All Products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Fetch New Arrivals (For Example, Recently Added Products)
router.get('/new', async (req, res) => {
  try {
    const newArrivals = await Product.find().sort({ createdAt: -1 }).limit(10); // Adjust limit as needed
    res.json(newArrivals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Fetch Sale Products (For Example, Products with Discounts)
router.get('/sale', async (req, res) => {
  try {
    const saleProducts = await Product.find({ onSale: true }); // Assuming you have a field 'onSale' in your Product model
    res.json(saleProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
