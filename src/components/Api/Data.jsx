import axios from "axios";
import { useEffect, useState } from "react";
import Home from "../../pages/Home";

function Data() {
  const [product, setProduct] = useState([]);

 useEffect(() => {
  const fetchData = async () => {
    try {
      const resProduct = await axios.get("http://localhost:8000/api/Product");
      console.log("Full API Response:", resProduct.data);

      // 👇 ਇੱਥੇ sirf resProduct.data.data ਲਓ
      setProduct(resProduct.data.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  fetchData();
}, []);
    console.log("Products State:", product); // debugging

  return (
    <>
      <Home data={product} />
    </>
  );
}
export default Data;
