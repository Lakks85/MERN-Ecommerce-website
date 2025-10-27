import React from "react";
import { Link } from "react-router-dom";

const ProductGrid = ({ products, loading, error }) => {
  if (loading) {
    return <p className="text-center text-gray-500">Loading products...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">Error: {error}</p>;
  }

  if (!products || products.length === 0) {
    return <p className="text-center text-gray-500">No products found.</p>;
  }

  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link to={`/product/${product._id}`} key={product._id} className="block">
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-transform transform hover:-translate-y-1">
              <div className="w-full h-96 mb-4 overflow-hidden rounded-lg">
                <img
                  src={product?.images?.[0]?.url || "/placeholder.jpg"}
                  alt={product?.name || "Product image"}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-medium text-gray-700 truncate">{product.name}</h3>
              <span className="font-semibold text-gray-900">
                Rs. {Number(product.price).toLocaleString()}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
