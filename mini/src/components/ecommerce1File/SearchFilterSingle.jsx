import { useEffect, useState } from 'react';
import axios from 'axios';

const SearchFilterSingle = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  // 🔹 Fetch all categories
  const getCategories = () => {
    axios
      .get('https://dummyjson.com/products/categories')
      .then((res) => res.data)
      .then((data) => setCategories(data));
  };

  // 🔹 Fetch all products initially
  const getAllProducts = () => {
    axios
      .get('https://dummyjson.com/products')
      .then((res) => res.data)
      .then((data) => setProducts(data.products));
  };

  useEffect(() => {
    getCategories();
    getAllProducts();
  }, []);

  // 🔹 Fetch products by selected category slug
  useEffect(() => {
    if (selectedCategory !== '') {
      axios
        .get(`https://dummyjson.com/products/category/${selectedCategory}`)
        .then((res) => res.data)
        .then((data) => setProducts(data.products));
    }
  }, [selectedCategory]);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1320px] mx-auto">
        <h1 className="text-center text-3xl sm:text-4xl font-bold mb-10 mt-20">
          Our Products
        </h1>

        {/* Category + Product layout */}
        <div className="grid grid-cols-1 md:grid-cols-[30%_auto] gap-6">
          {/* ===== CATEGORY LIST ===== */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
            <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">
              Product Category
            </h3>
            <ul className="flex md:flex-col flex-wrap gap-2 justify-center md:justify-start">
              {categories.map((cat, i) => (
                <li
                  key={i}
                  onClick={() => setSelectedCategory(cat.slug)} // ✅ use slug for fetching
                  className={`px-3 py-2 text-[18px] cursor-pointer font-serif rounded-md transition-all 
                    ${
                      selectedCategory === cat.slug
                        ? 'bg-blue-600 text-white scale-[1.05]'
                        : 'bg-[#ccc] hover:bg-blue-500 hover:text-white'
                    }`}
                >
                  {cat.name} {/* ✅ display name only */}
                </li>
              ))}
            </ul>
          </div>

          {/* ===== PRODUCT GRID ===== */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length >= 1 ? (
                products.map((product, i) => (
                  <div
                    key={i}
                    className="shadow-lg text-center pb-4 rounded-md overflow-hidden hover:scale-[1.03] transition-all bg-white"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-[250px] object-cover"
                    />
                    <div className="p-3">
                      <h4 className="mt-2 font-semibold text-lg line-clamp-1">
                        {product.title}
                      </h4>
                      <b className="text-[#00072D] text-lg">Rs {product.price}</b>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center col-span-full text-gray-600">
                  No products found
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilterSingle;
