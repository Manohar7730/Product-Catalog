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
  const [sortPrice, setSortPrice] = useState("");
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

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

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortPrice === "lowToHigh") return a.price - b.price;
    if (sortPrice === "highToLow") return b.price - a.price;
    return 0;
  });

  if (loading) return <p>Loading products...</p>;

  return (
    <div id="application">
      <Header
        searchTerm={searchTerm}
        selectCategory={selectCategory}
        setSearchTerm={setSearchTerm}
        setSelectCategory={setSelectCategory}
        sortPrice={sortPrice}
        setSortPrice={setSortPrice}
      />
      <main>
        {sortedProducts.map((p) => (
          <ProductGrid
            key={p.id}
            p={p}
            toggleFavorite={toggleFavorite}
            isFavorite={favorites.includes(p.id)}
          />
        ))}
      </main>
      <Footer favorites={favorites} />
    </div>
  );
}
