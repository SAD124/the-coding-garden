import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products] = useState([
    {
      id: 1,
      name: "Laptop",
      price: "$999",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      name: "Headphones",
      price: "$199",
      image:
        "https://i.insider.com/5798bc21dd0895e4518b47d0",
    },
    {
      id: 3,
      name: "Smartphone",
      price: "$699",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60",
    },
  ]);

  const navigate = useNavigate();

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="p-6 mt-20">
      <h1 className="text-2xl font-bold mb-4 text-center">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            onClick={() => handleProductClick(item)}
            className="border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p className="text-gray-700">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


// Explaination

// This component shows all products on one page. main

// You use useState to store the product list in local state: line:5
// You’re not updating it here, so setProducts isn’t needed — just reading it.

// You use this React Router hook to programmatically navigate to another route: line 29
// /product/${product.id} — navigates to a dynamic route like /product/1.  line 32
// { state: { product } } — sends the entire product object as extra data along with navigation.
// So when you click a product, you’re sending both:
// URL parameter: id (used by useParams)
// State object: { product } (used by useLocation)



// Connection b/w product and product detail page
// 1. User clicks a product card handleProductClick runs
// 2. navigate(/product/${id}, { state: { product } }) ....... Moves to /product/1 and carries product data
// 3. ProductDetail receives it ........ useParams gets id, useLocation gets product
// 4. Page shows product details ...... Displays name, price, image, and text
// 5. User clicks “Back” ...... navigate("/products") returns to product list


// Why both useParams and useLocation?
// useParams helps identify which product is being viewed via URL.
// useLocation helps get full product details without re-fetching them from a server.

// If you had a backend API, you’d use only the id from useParams to fetch product details again.
// But since this example uses static data, you pass the full product using useLocation.