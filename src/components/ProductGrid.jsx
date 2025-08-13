import React from "react";
import "../styles/product-grid.css";

export default function ProductGrid(props) {
  const { title, price, image, category, description, rating } = props.p;
  return (
    <div className="product">
      <div className="product-image">
        <img src={image} alt="Product" title={description} />
      </div>
      <p className="product-name">Name: {title}</p>
      <p className="product-price">Price: {price}$</p>
      <p className="product-category">Category: {category}</p>
      <p className="product-rating">
        Average rating of {rating.rate} by {rating.count} trusted users
      </p>
      <button className="favorite">Add Favorite</button>
    </div>
  );
}
