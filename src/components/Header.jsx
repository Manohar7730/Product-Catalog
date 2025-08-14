import React from "react";
import "../styles/header.css";

export default function Header(props) {
  const { searchTerm, setSearchTerm, selectCategory, setSelectCategory } =
    props;
  return (
    <header id="header">
      <h1>Product Catalog</h1>
      <div id="search-container">
        <input
          type="text"
          placeholder="Search products..."
          id="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          name="category"
          id="category-select"
          value={selectCategory}
          onChange={(e) => setSelectCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="jewelery">Jewelry</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>
      </div>
    </header>
  );
}
