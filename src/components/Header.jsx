import React from "react";
import "../styles/header.css";

export default function Header() {
  return (
    <header id="header">
      <h1>Product Catalog</h1>
      <div id="search-container">
        <input type="text" placeholder="Search products..." id="search-bar" />
        <select name="category" id="category-select">
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="home">Home</option>
        </select>
      </div>
    </header>
  );
}
