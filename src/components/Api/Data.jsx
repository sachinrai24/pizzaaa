import axios from "axios";
import { useEffect, useState } from "react";
import ProductList from "../Product";

function Data() {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const resProduct = await axios.get("http://localhost:8000/api/Product");
        console.log("Full API Response:", resProduct.data);
        setProduct(resProduct.data.data || []);
        setError(null);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Cannot connect to server. Make sure backend is running on port 8000.");
        // Fallback to mock data for development
        setProduct([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading products...</div>;
  if (error) return <div style={{color: 'red'}}>{error}</div>;

  return (
    <>
      <ProductList  />
    </>
  );
}

export default Data;