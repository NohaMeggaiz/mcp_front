import React, { useState } from "react";
import { Product } from "../types";
import "./AddProductModal.css";

type Props = {
  onClose: () => void;
  onProductAdded: (product: Product) => void;
};

export default function AddProductModal({ onClose, onProductAdded }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
    const [variantsText, setVariantsText] = useState(""); 


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const variants = variantsText
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);

      const res = await fetch("http://localhost:4000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          price: parseFloat(price),
          category,
          inStock,
          imageUrl,
            variants,
        }),
      });
      const newProduct: Product = await res.json();
      onProductAdded(newProduct);
      onClose();
    } catch (err) {
      console.error("Failed to add product:", err);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Name*:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Description:
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>
          <label>
            Price*:
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </label>
          <label>
            Category*:
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </label>
          <label>
            In Stock:
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
            />
          </label>
          <label>
            Image URL:
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </label>
          <label>
            Variants (comma-separated):
            <input
              type="text"
              placeholder="e.g. S, M, L, XL"
              value={variantsText}
              onChange={(e) => setVariantsText(e.target.value)}
            />
          </label>
          <div className="modal-buttons">
            <button type="submit">Add</button>
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
