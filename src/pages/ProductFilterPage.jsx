import React from "react";
import { MainLayout } from "../layouts/MainLayout";
import SearchBar from "../layouts/SearchBar";
import ProductList from "../components/Product";

const ProductFilterPage = () => {
  return (
    <>
      <MainLayout
        content={<>
        <SearchBar />
        <ProductList heading="Filtered Products" mode="filter"  />
       </> }
        header={true}
        sidebar={true}
      />
    </>
  );
};

export default ProductFilterPage;
