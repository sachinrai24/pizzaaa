import React, { useState } from 'react';

const FoodOffersPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const offers = [
    {
      id: 1,
      title: "Family Feast Deal",
      description: "Get 2 large pizzas, garlic bread, and 1.5L soda for just $24.99",
      discount: "30% OFF",
      category: "combo",
      price: 24.99,
      originalPrice: 35.97,
      image: "🍕",
      rating: 4.8,
      timeLeft: "4h 22m",
      popular: true
    },
    {
      id: 2,
      title: "Burger Bonanza",
      description: "Buy any burger and get fries and drink for half price",
      discount: "50% OFF",
      category: "burger",
      price: 12.99,
      originalPrice: 25.98,
      image: "🍔",
      rating: 4.5,
      timeLeft: "6h 15m"
    },
    {
      id: 3,
      title: "Sushi Platter Special",
      description: "Deluxe sushi platter for 2 people with miso soup",
      discount: "25% OFF",
      category: "sushi",
      price: 29.99,
      originalPrice: 39.99,
      image: "🍣",
      rating: 4.9,
      timeLeft: "1h 45m",
      popular: true
    },
    {
      id: 4,
      title: "Free Dessert",
      description: "Get a free chocolate lava cake with any order over $30",
      discount: "FREE",
      category: "dessert",
      price: 0,
      originalPrice: 6.99,
      image: "🍰",
      rating: 4.7,
      timeLeft: "12h 30m"
    },
    {
      id: 5,
      title: "Breakfast Combo",
      description: "Pancakes, eggs, bacon and coffee for a perfect morning",
      discount: "20% OFF",
      category: "breakfast",
      price: 10.99,
      originalPrice: 13.74,
      image: "🥞",
      rating: 4.6,
      timeLeft: "23h 59m"
    },
    {
      id: 6,
      title: "Pasta Night",
      description: "Any pasta dish with garlic bread and salad",
      discount: "15% OFF",
      category: "pasta",
      price: 14.99,
      originalPrice: 17.63,
      image: "🍝",
      rating: 4.4,
      timeLeft: "5h 10m"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Offers', icon: '🎯' },
    { id: 'combo', name: 'Combos', icon: '🍽️' },
    { id: 'burger', name: 'Burgers', icon: '🍔' },
    { id: 'sushi', name: 'Sushi', icon: '🍣' },
    { id: 'dessert', name: 'Desserts', icon: '🍰' },
    { id: 'breakfast', name: 'Breakfast', icon: '🥞' },
    { id: 'pasta', name: 'Pasta', icon: '🍝' }
  ];

  const filteredOffers = selectedCategory === 'all' 
    ? offers 
    : offers.filter(offer => offer.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="mb-8">
        {/* Category Filters */}
        <div className="mt-8 flex overflow-x-auto pb-3 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex flex-col items-center px-5 py-3 mr-3 rounded-2xl whitespace-nowrap transition-all ${selectedCategory === category.id 
                ? 'bg-gradient-to-r from-[#FFA726] to-[#FFB300] text-[#1E1B38] font-semibold shadow-lg' 
                : 'bg-white/5 text-[#F5F5F5] backdrop-blur-md border border-[#5F4B8B]/30 hover:bg-white/10'}`}
            >
              <span className="text-xl mb-1">{category.icon}</span>
              <span className="text-sm">{category.name}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOffers.map(offer => (
          <div 
            key={offer.id} 
            className="group bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-xl rounded-3xl overflow-hidden border border-[#5F4B8B]/30 transition-all duration-300 hover:border-[#FFA726]/30 hover:shadow-2xl hover:shadow-[#FFA726]/10 relative"
          >
            {/* Popular Badge */}
            {offer.popular && (
              <div className="absolute top-4 left-4 z-30 bg-gradient-to-r from-[#FFB300] to-[#FFA726] text-[#1E1B38] font-bold py-1 px-3 rounded-full text-xs flex items-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                </svg>
                Popular
              </div>
            )}
            
            {/* Discount Badge */}
            <div className="absolute top-4 right-4 z-30 bg-[#1E1B38] text-[#FFB300] font-bold py-2 px-4 rounded-full text-sm shadow-lg">
              {offer.discount}
            </div>
            
            {/* Offer Image/Icon */}
            <div className="h-40 relative overflow-hidden bg-gradient-to-br from-[#5F4B8B] to-[#7E69AB] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B38] to-transparent opacity-80 z-10"></div>
              
              <div className="text-6xl z-20 relative transform group-hover:scale-110 transition-transform duration-300">
                {offer.image}
              </div>
              
              {/* Timer for limited offers */}
              <div className="absolute bottom-4 left-4 z-20">
                <div className="flex items-center bg-[#1E1B38]/80 backdrop-blur-sm rounded-full py-1 px-3 text-[#F5F5F5] text-xs">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                    <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Ends in: {offer.timeLeft}
                </div>
              </div>
            </div>
            
            {/* Offer Details */}
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-[#FFA726] transition-colors">{offer.title}</h3>
                <div className="flex items-center bg-[#1E1B38]/60 rounded-full px-3 py-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFB300" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#FFB300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-[#F5F5F5] ml-1 text-sm">{offer.rating}</span>
                </div>
              </div>
              
              <p className="text-[#F5F5F5]/80 mb-5 leading-relaxed">{offer.description}</p>
              
              <div className="flex justify-between items-center">
                <div>
                  {offer.originalPrice > 0 && (
                    <p className="text-[#F5F5F5]/60 line-through text-sm">${offer.originalPrice.toFixed(2)}</p>
                  )}
                  <div className="flex items-end">
                    {offer.price > 0 ? (
                      <>
                        <p className="text-2xl font-bold text-[#FFA726]">${offer.price.toFixed(2)}</p>
                        <p className="text-[#F5F5F5]/60 text-sm ml-2 mb-1">only</p>
                      </>
                    ) : (
                      <p className="text-2xl font-bold text-[#FFA726]">FREE</p>
                    )}
                  </div>
                </div>
                
                <button className="bg-gradient-to-r from-[#FFA726] to-[#FFB300] hover:from-[#FFB300] hover:to-[#FFC107] text-[#1E1B38] font-semibold py-3 px-5 rounded-full transition-all duration-300 flex items-center transform group-hover:scale-105 shadow-md hover:shadow-lg hover:shadow-[#FFA726]/30">
                  Order Now
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-2">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredOffers.length === 0 && (
        <div className="text-center py-16">
          <div className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-xl rounded-3xl p-10 max-w-md mx-auto border border-[#5F4B8B]/30">
            <div className="text-6xl mb-4">🍕</div>
            <h3 className="text-2xl font-bold text-[#F5F5F5] mt-4">No offers found</h3>
            <p className="text-[#F5F5F5]/80 mt-3">There are no current offers in this category. Check back later for new delicious deals!</p>
            <button 
              onClick={() => setSelectedCategory('all')}
              className="mt-6 bg-gradient-to-r from-[#FFA726] to-[#FFB300] text-[#1E1B38] font-semibold py-2 px-6 rounded-full transition-all hover:shadow-lg hover:shadow-[#FFA726]/30"
            >
              View All Offers
            </button>
          </div>
        </div>
      )}

      {/* Footer Note */}
      <footer className="mt-12 text-center">
        <p className="text-[#F5F5F5]/60 text-sm">Offers are updated daily. Check back often for new delicious deals! 🍕</p>
      </footer>
    </div>
  );
};

export default FoodOffersPage;