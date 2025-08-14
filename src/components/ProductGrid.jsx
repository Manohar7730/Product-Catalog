import React from "react";
import "../styles/product-grid.css";

export default function ProductGrid({ p, isFavorite, toggleFavorite }) {
  const { id, title, price, image, category, description, rating } = p;

  return (
    <div className={`product ${isFavorite ? "product-favorite" : ""}`}>
      <div className="product-image">
        <img src={image} alt={title} title={description} />
      </div>
      <p className="product-name">Name: {title}</p>
      <p className="product-price">Price: {price}$</p>
      <p className="product-category">Category: {category}</p>
      <p className="product-rating">
        Average rating of {rating.rate} by {rating.count} trusted users
      </p>
      <button
        className={`favorite ${isFavorite ? "favorite-active" : ""}`}
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? "★ Remove Favorite" : "☆ Add Favorite"}
      </button>
    </div>
  );
}
