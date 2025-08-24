import GlowCard from "./Cards";
import { Calendar, Clock, Tag, Zap } from "lucide-react";

function SpecialOffers() {
  const offers = [
    {
      id: 1,
      title: "Tuesday Pizza Madness",
      description:
        "Buy 1 Get 1 Free on all large pizzas. Dine-in or takeaway available.",
      discount: "50% OFF",
      days: "Every Tuesday",
      time: "4 PM - 10 PM",
      promoCode: "BOGOTUES",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      title: "First Order Welcome",
      description:
        "New customers enjoy 20% off their first online order. Applies to all menu items.",
      discount: "20% OFF",
      days: "Every day",
      promoCode: "WELCOME20",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <section className="py-16 px-4 ">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-[#FFA726] to-[#FFB74D] text-[#1E1B38] py-2 px-6 rounded-full mb-4">
            <Zap size={18} className="mr-2" />
            <span className="font-semibold">Limited Time Offers</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Special Promotions
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Discover our exclusive deals and save on your favorite meals
          </p>
        </div>

        {/* Offers Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <div key={offer.id} className="w-full">
              <GlowCard
                glowColor="purple"
                className="overflow-hidden group cursor-pointer h-full border border-white/10 hover:border-white/20 transition-all duration-300"
                customSize={true}
              >
                <div className="flex flex-col md:flex-row h-full">
                  {/* Image Section - Left Side */}
                  <div className="md:w-2/5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-48 md:h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="bg-gradient-to-r from-[#FFA726] to-[#FFB74D] text-[#1E1B38] font-bold py-2 px-4 rounded-full text-sm shadow-lg">
                        {offer.discount}
                      </span>
                    </div>
                  </div>

                  {/* Content Section - Right Side */}
                  <div className="md:w-3/5 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-xl mb-3 text-white group-hover:text-[#FFB74D] transition-colors">
                        {offer.title}
                      </h3>

                      <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                        {offer.description}
                      </p>
                    </div>

                    <div>
                      <div className="space-y-3 mb-5">
                        <div className="flex items-center text-sm text-gray-400">
                          <Calendar
                            size={16}
                            className="mr-3 text-[#FFA726]"
                          />
                          <span>{offer.days}</span>
                        </div>
                        {offer.time && (
                          <div className="flex items-center text-sm text-gray-400">
                            <Clock size={16} className="mr-3 text-[#FFA726]" />
                            <span>{offer.time}</span>
                          </div>
                        )}
                      </div>

                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Tag size={14} className="text-[#FFB74D] mr-2" />
                            <span className="text-xs text-gray-400">Use code:</span>
                          </div>
                          <span className="font-mono text-[#FFB74D] font-bold text-sm">
                            {offer.promoCode}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SpecialOffers;