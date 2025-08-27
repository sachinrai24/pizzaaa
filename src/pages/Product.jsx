import React, { useEffect, useState } from "react";
import ProductDetail from "../layouts/ProductDetail";
import { MainLayout } from "../layouts/MainLayout";

const Product = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // sidebar only if width >= 768px
  const showSidebar = screenWidth >= 768;

  return (
    <>
      <MainLayout content={<ProductDetail />} sidebar={showSidebar} header={showSidebar}/>
    </>
  );
};

export default Product;
