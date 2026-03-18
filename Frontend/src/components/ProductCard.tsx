// 📁 Updated Frontend Code (Integrated with Backend - No Style/Structure Changes)

// ✅ ProductCard.tsx (Product Card Component)
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discountPercentage = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  return (
    <Link to={`/product/${product._id}`} className="group">  {/* Updated */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300"
      >
        <div className="relative aspect-square">
          <img
            src={product.imageUrl || '/placeholder.jpg'}  // Updated to support your backend image structure
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.discount_price && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              -{discountPercentage}%
            </div>
          )}
          {product.status === 'new' && (
            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              NEW
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-black">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>  {/* Updated */}
          <div className="flex justify-between items-center">
            <div>
              {product.discount_price ? (
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-red-500">₹{product.discount_price}</span>
                  <span className="text-sm text-gray-500 line-through">₹{product.price}</span>
                </div>
              ) : (
                <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-4 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              View Details
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
