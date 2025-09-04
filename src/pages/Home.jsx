import { MainLayout } from '../layouts/MainLayout';
import SearchBar from '../layouts/SearchBar';
import CateSwiper from '../components/CateSwiper';
import ProductList from '../components/Product';
import CustomSwiper from '../layouts/Swiper';
import SpecialOffers from '../layouts/Offers';
import { useState, useEffect, useCallback } from 'react';

const Home = () => {
  
  

  return (
    <MainLayout
      content={
        <>
          <SearchBar />
          <CustomSwiper/>
          <CateSwiper />
          <ProductList  />
          <SpecialOffers/>
        </>
      }
      footer={true}
      header={true}
      sidebar={true}
    />
  );
};

export default Home;