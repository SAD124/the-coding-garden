import React from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const product = state?.product;

  // If someone opens /product/:id directly (without state)
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center">
        <p className="text-lg font-semibold text-gray-700 mb-4">
          ⚠️ Product not found.
        </p>  
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 mt-20">
      {/* Back Button */}
      <button
        onClick={() => navigate("/products")}
        className="self-start mb-6 ml-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        ← Back
      </button>

      {/* Product Card */}
      <div className="bg-white shadow-lg rounded-2xl max-w-3xl w-full p-6 flex flex-col lg:flex-row items-center gap-8">
        {/* Image Section */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full lg:w-1/2 rounded-xl object-cover h-64"
        />

        {/* Product Details */}
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-2xl font-semibold text-blue-600">{product.price}</p>
          <p className="text-gray-600 leading-relaxed">
            This {product.name.toLowerCase()} is one of the latest models in our
            collection, combining performance and design to give you the best
            experience possible. Perfect for professionals and everyday use.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition">
              Add to Cart
            </button>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Product ID display */}
      <p className="mt-6 text-gray-500 text-sm">Product ID: {id}</p>
    </div>
  );
}


// Explaination
// useParams() Reads the :id from the URL: line 5

// Reads the state object you passed using navigate: line6, 9
// This retrieves the product data you sent from the previous page.

