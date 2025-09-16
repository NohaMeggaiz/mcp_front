/*import React from "react";
import { Product } from "../types";
import "./ProductCard.css";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const handleAddToCart = () => {
    if (!product.inStock) return;
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div className="product-card">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>

        <button
          className="add-button"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}*/
import React, { useState } from "react";
import { Product } from "@/types";
import "./ProductCard.css";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants ? product.variants[0] : ""
  );

  const handleAddToCart = () => {
    if (!product.inStock) return;
    alert(
      `Added ${product.name} ${
        selectedVariant ? `(${selectedVariant})` : ""
      } to cart!`
    );
  };

  return (
    <div className="product-card">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>

    <div className="variant-space">
    {product.variants && product.variants.length > 0 ? (
      <select
        className="variant-select"
        value={selectedVariant}
        onChange={(e) => setSelectedVariant(e.target.value)}
      >
        {product.variants.map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </select>
    ) : (
      <div className="variant-placeholder" />
    )}
  </div>

        <button
          className="add-button"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

