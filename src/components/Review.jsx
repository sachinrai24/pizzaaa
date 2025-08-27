import { useState } from "react";
import { Star, ChevronDown, ChevronUp, Calendar, User, X, Send } from "lucide-react";

function ReviewSection() {
  const [expandedReview, setExpandedReview] = useState(null);
  const [sortBy, setSortBy] = useState("recent");
  const [filterRating, setFilterRating] = useState("all");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: "",
    comment: "",
    name: ""
  });
  const [hoverRating, setHoverRating] = useState(0);

  const reviews = [
    {
      id: 1,
      user: "Sarah Johnson",
      rating: 5,
      date: "2 days ago",
      title: "Absolutely delicious!",
      comment: "This Margherita pizza is probably the best I've ever had. The ingredients were fresh, the crust was perfectly crispy, and the flavors were amazing. Will definitely order again!",
      helpful: 12,
      verified: true
    },
    {
      id: 2,
      user: "Michael Chen",
      rating: 4,
      date: "1 week ago",
      title: "Great pizza, fast delivery",
      comment: "The pizza arrived hot and fresh. The crust had a nice texture and the cheese was perfect. Only reason for 4 stars is I felt it could use a bit more basil. Overall very satisfied!",
      helpful: 8,
      verified: true
    },
    {
      id: 3,
      user: "Emma Rodriguez",
      rating: 5,
      date: "2 weeks ago",
      title: "Authentic Italian taste",
      comment: "Reminds me of the pizza I had in Naples. The simplicity of ingredients really shines through. The tomatoes were fresh and flavorful, and the mozzarella was top quality.",
      helpful: 15,
      verified: false
    }
  ];

  const ratingSummary = {
    average: 4.8,
    total: 247,
    distribution: {
      5: 198,
      4: 35,
      3: 10,
      2: 3,
      1: 1
    }
  };

  const toggleReview = (id) => {
    setExpandedReview(expandedReview === id ? null : id);
  };

  const handleRatingClick = (rating) => {
    setNewReview({ ...newReview, rating });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview({ ...newReview, [name]: value });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    // Here you would typically send the review to your backend
    console.log("New review:", newReview);
    
    // Reset form and close
    setNewReview({
      rating: 0,
      title: "",
      comment: "",
      name: ""
    });
    setShowReviewForm(false);
    
    // Show success message (you could add a toast notification)
    alert("Thank you for your review!");
  };

  const filteredReviews = reviews
    .filter(review => filterRating === "all" || review.rating === parseInt(filterRating))
    .sort((a, b) => {
      if (sortBy === "recent") return new Date(b.date) - new Date(a.date);
      if (sortBy === "helpful") return b.helpful - a.helpful;
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      return 0;
    });

  return (
    <div className="px-4">
      {/* Review Header */}
      <div className="">
        <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
        
        {/* Rating Summary */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-3">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center mb-4 md:mb-0">
              <div className="text-4xl font-bold text-orange-400">{ratingSummary.average}</div>
              <div className="flex justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(ratingSummary.average) ? "text-yellow-400 fill-current" : "text-gray-400"}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-300 mt-1">{ratingSummary.total} reviews</div>
            </div>
            
            {/* Rating Distribution */}
            <div className="flex-1 max-w-md">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center mb-1">
                  <div className="w-8 text-sm text-gray-300">{rating}★</div>
                  <div className="flex-1 bg-gray-700 rounded-full h-2 mx-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{ width: `${(ratingSummary.distribution[rating] / ratingSummary.total) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-8 text-sm text-gray-300">{ratingSummary.distribution[rating]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Sort Controls */}
      <div className="flex flex-wrap gap-3 mb-6 justify-between items-center">
        <div className="flex gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white"
          >
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
          </select>
          
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        {/* Write Review Button */}
        <button 
          onClick={() => setShowReviewForm(true)}
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-2 px-4 rounded-lg transition-all flex items-center"
        >
          <Send size={16} className="mr-2" />
          Write a Review
        </button>
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#2a2546] to-[#1E1B38] rounded-2xl p-6 w-full max-w-md border border-white/10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Write a Review</h3>
              <button 
                onClick={() => setShowReviewForm(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Rating Stars */}
              <div>
                <label className="block text-sm font-medium mb-2">Your Rating</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRatingClick(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="text-2xl focus:outline-none"
                    >
                      {star <= (hoverRating || newReview.rating) ? (
                        <span className="text-yellow-400">★</span>
                      ) : (
                        <span className="text-gray-400">☆</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={newReview.name}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Review Title */}
              <div>
                <label className="block text-sm font-medium mb-2">Review Title</label>
                <input
                  type="text"
                  name="title"
                  value={newReview.title}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Summarize your experience"
                  required
                />
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-sm font-medium mb-2">Your Review</label>
                <textarea
                  name="comment"
                  value={newReview.comment}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Share details of your experience..."
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={newReview.rating === 0}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition-all"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center mr-3">
                  <User size={16} className="text-orange-400" />
                </div>
                <div>
                  <div className="font-medium">{review.user}</div>
                  <div className="flex items-center text-sm text-gray-400">
                    <div className="flex mr-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < review.rating ? "text-yellow-400 fill-current" : "text-gray-400"}
                        />
                      ))}
                    </div>
                    <span className="mx-1">•</span>
                    <Calendar size={12} className="mr-1" />
                    {review.date}
                    {/* {review.verified && (
                      <>
                        <span className="mx-1">•</span>
                        <span className="text-orange-400">Verified</span>
                      </>
                    )} */}
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => toggleReview(review.id)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {expandedReview === review.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
            
            <h4 className="font-semibold mt-3 text-orange-100">{review.title}</h4>
            
            {(expandedReview === review.id || review.comment.length < 150) ? (
              <p className="text-gray-300 mt-2 text-sm">{review.comment}</p>
            ) : (
              <p className="text-gray-300 mt-2 text-sm">
                {review.comment.slice(0, 150)}...
                <button
                  onClick={() => toggleReview(review.id)}
                  className="text-orange-400 hover:text-orange-300 ml-1 text-sm"
                >
                  Read more
                </button>
              </p>
            )}
            
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
              <div className="text-xs text-gray-400">
                {review.helpful} people found this helpful
              </div>
              <button className="text-xs bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1 rounded-lg transition-colors">
                Helpful
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Reviews Button */}
      {filteredReviews.length > 0 && (
        <div className="mt-8 text-center">
          <button className="bg-white/10 hover:bg-white/20 text-gray-300 font-medium py-2 px-6 rounded-lg transition-colors border border-white/10">
            Load More Reviews
          </button>
        </div>
      )}
    </div>
  );
}

export default ReviewSection;