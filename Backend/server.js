import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import productsRoutes from './routes/productsRoutes.js';  // Note the .js extension
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log('✅ Connected to MongoDB Atlas successfully!'))
.catch((error) => console.error('❌ Error connecting to MongoDB:', error.message));

// API Route for Products
app.use('/api/products', productsRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
