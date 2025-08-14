import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectCategory, setSelectCategory] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchedSearch = product.title
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const matchedFilter = selectCategory
      ? product.category.toLowerCase() === selectCategory.toLowerCase()
      : true;
    return matchedSearch && matchedFilter;
  });

  if (loading) return <p>Loading products...</p>;

  return (
    <div id="application">
      <Header
        searchTerm={searchTerm}
        selectCategory={selectCategory}
        setSearchTerm={setSearchTerm}
        setSelectCategory={setSelectCategory}
      />
      <main>
        {filteredProducts.map((p) => (
          <ProductGrid key={p.id} p={p} />
        ))}
      </main>
      <Footer />
    </div>
  );
}
