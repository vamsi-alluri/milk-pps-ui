// components/ProductCard.js
import React from 'react';
import { getProductImage } from '../utils/ImageLoader';

const ProductCard = ({ name, description, image }) => {
  const imageSrc = getProductImage(image);

  return (
    <div className="max-w-sm bg-sky-100 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={imageSrc}
        alt={name}
        className="w-full h-55 object-cover"
      />
      <div className="p-4 border-top bg-pink-100 shadow-md">
        <h4 className="text-lg text-center font-semibold text-gray-800 mb-1">{name}</h4>
        <p className="text-sm text-center text-gray-600">{description}</p>
      </div>
    </div>

  );
};

export default ProductCard;
