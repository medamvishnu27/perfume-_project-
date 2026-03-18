import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useCartStore } from '../store/cartStore';

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const clearCart = useCartStore(state => state.clearCart);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  const submitReview = async () => {
    try {
        await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/reviews`, {
            productId: id,
            rating,
            review
        });
        alert('Review submitted successfully');
    } catch (error) {
        console.error('Error submitting review:', error);
    }
};


  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Thank you for your order!
        </h1>
        <p className="text-gray-600 mb-8">
          Your order has been confirmed and will be shipped soon.
        </p>

        {/* Review Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-semibold mb-4">How was your experience?</h2>
          
          <div className="flex justify-center space-x-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="focus:outline-none"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share your thoughts about your order..."
            className="w-full p-3 border rounded-md mb-4 h-32"
          />

          <button
            onClick={handleSubmitReview}
            className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors mb-4"
          >
            Submit Review
          </button>
        </div>

        <button
          onClick={() => navigate('/')}
          className="bg-gray-100 text-gray-800 px-6 py-3 rounded-md hover:bg-gray-200 transition-colors"
        >
          Continue Shopping
        </button>
      </motion.div>
    </div>
  );
};

export default OrderConfirmation;