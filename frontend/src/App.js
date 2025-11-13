import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";


function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:5000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div>
      <h1>Product Manager</h1>
      <ProductForm onProductAdded={fetchProducts} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ProductList products={products} fetchProducts={fetchProducts} />
      )}
    </div>
  );
}

export default App;
