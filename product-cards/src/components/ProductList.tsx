import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/types";
import "./ProductList.css";
import AddProductModal from "./AddProductModal";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [showModal, setShowModal] = useState(false);

  const fetchProducts = (category?: string) => {
    setLoading(true);
    let url = "http://localhost:4000/products";
    if (category) url += `?category=${encodeURIComponent(category)}`;

    fetch(url)
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);

        if (!category) {
          const distinct = Array.from(new Set(data.map((p) => p.category)));
          setCategories(distinct);
        }
      })
      .catch((err) => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts(); // fetch all products initially
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      fetchProducts(selectedCategory); // fetch filtered products
    } else {
      fetchProducts(); // fetch all again
    }
  }, [selectedCategory]);

  const handleProductAdded = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    if (!categories.includes(newProduct.category)) {
      setCategories((prev) => [...prev, newProduct.category]);
    }
  };

  if (loading) {
    return <p className="loading">Loading products...</p>;
  }

  return (
    <div>
      {/* Filter + Add Product Button */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <label htmlFor="category">Filter by Category: </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{
            padding: "8px 14px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </div>

      {/* Add Product Modal */}
      {showModal && (
        <AddProductModal
          onClose={() => setShowModal(false)}
          onProductAdded={handleProductAdded}
        />
      )}

      {/* Product Grid */}
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
