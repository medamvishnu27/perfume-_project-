import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative h-[600px] bg-cover bg-center" style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2070")'
    }}>
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="text-white max-w-xl">
          <h1 className="text-5xl font-bold mb-6">Discover Your Signature Scent</h1>
          <p className="text-xl mb-8">
            Explore our curated collection of luxury fragrances and find the perfect perfume that tells your story.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-md font-semibold flex items-center space-x-2 hover:bg-gray-100 transition-colors">
            <span>Shop Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;