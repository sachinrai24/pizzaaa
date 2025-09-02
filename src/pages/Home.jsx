import { MainLayout } from '../layouts/MainLayout';
import SearchBar from '../layouts/SearchBar';
import CateSwiper from '../components/CateSwiper';
import ProductList from '../components/Product';
import CustomSwiper from '../layouts/Swiper';
import SpecialOffers from '../layouts/Offers';
import { useState, useEffect, useCallback } from 'react';

// Sample products data with reliable image URLs
const productsData = [
  {
    id: 1,
    name: "Pepperoni Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    rating: 4.7,
    reviews: 450,
    price: 50.99,
    category: "Pizza"
  },
  {
    id: 2,
    name: "Veggie Supreme",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    rating: 4.5,
    reviews: 320,
    price: 42.5,
    category: "Pizza"
  },
  {
    id: 3,
    name: "Margherita",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400",
    rating: 4.8,
    reviews: 500,
    price: 39.99,
    category: "Pizza"
  },
  {
    id: 4,
    name: "Cheeseburger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    rating: 4.3,
    reviews: 280,
    price: 12.99,
    category: "Burgers"
  },
  {
    id: 5,
    name: "Chocolate Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
    rating: 4.9,
    reviews: 150,
    price: 6.99,
    category: "Drinks"
  },
  {
    id: 6,
    name: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    rating: 4.2,
    reviews: 190,
    price: 14.99,
    category: "Salads"
  },
  {
    id: 7,
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    rating: 4.8,
    reviews: 320,
    price: 8.99,
    category: "Desserts"
  },
];

const Home = ({data}) => {
  console.log(data)
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  // Filter products based on search and filters
  const filterProducts = useCallback(() => {
    let result = productsData;

    // Apply search filter
    if (searchQuery) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.category && product.category.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply category filter
    if (filters.categories && filters.categories.length > 0) {
      result = result.filter(product =>
        filters.categories.includes(product.category)
      );
    }

    // Apply price filter
    if (filters.min !== undefined && filters.max !== undefined) {
      result = result.filter(product =>
        product.price >= filters.min && product.price <= filters.max
      );
    }

    // Apply rating filter
    if (filters.rating) {
      const minRating = parseInt(filters.rating.charAt(0));
      result = result.filter(product => product.rating >= minRating);
    }

    // Apply sorting
    if (filters.sort) {
      switch (filters.sort) {
        case "Price: Low to High":
          result = [...result].sort((a, b) => a.price - b.price);
          break;
        case "Price: High to Low":
          result = [...result].sort((a, b) => b.price - a.price);
          break;
        case "Highest Rated":
          result = [...result].sort((a, b) => b.rating - a.rating);
          break;
        case "Popularity":
          result = [...result].sort((a, b) => b.reviews - a.reviews);
          break;
        default:
          break;
      }
    }

    setFilteredProducts(result);
  }, [searchQuery, filters]);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);
  const token=localStorage.getItem("token");
  console.log(token);

  return (
    <MainLayout
      content={
        <>
          <SearchBar onSearch={handleSearch} onFilterChange={handleFilterChange} />
          <CustomSwiper/>
          <CateSwiper />
          <ProductList products={filteredProducts} />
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