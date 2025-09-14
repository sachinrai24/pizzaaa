import React, { useEffect, useState } from "react";
import { Edit } from "lucide-react";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("orders");
  const [profilePic, setProfilePic] = useState(null);

  const [user, setUser] = useState({
    name: "",
    email: "",
    joinedDate: "January 2022",
    deliveryAddress: "123 Main St, Apt 4B, San Francisco, CA 94110",
    phone: "(555) 123-4567",
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser((prev) => ({
        ...prev,
        name: parsedUser.name || "No Name",
        email: parsedUser.email || "No Email",
      }));
    }
  }, []);

  const orders = [
    {
      id: 1,
      restaurant: "Pasta Paradise",
      date: "Today",
      items: "Spaghetti Carbonara, Garlic Bread",
      price: "$24.50",
      status: "Delivered",
      rating: 4.5,
    },
    {
      id: 2,
      restaurant: "Sushi Haven",
      date: "Yesterday",
      items: "California Roll, Miso Soup",
      price: "$18.20",
      status: "Delivered",
      rating: 5,
    },
  ];

  // Upload local profile pic
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePic(URL.createObjectURL(file));
  };

  // Get initials if no pic
  const getInitials = (name) => {
    if (!name) return "NN";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="min-h-screen mt-5 text-[#F5F5F5]">
      {/* Profile Card */}
      <div
        className="backdrop-blur-xl rounded-2xl p-6 shadow-xl relative border border-[#5F4B8B]/30"
        style={{ backgroundColor: "rgba(30, 27, 56, 0.85)" }}
      >
        {/* Gradient Top Border */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FFA726]/0 via-[#FFA726]/60 to-[#FFA726]/0"></div>

        {/* Edit Profile Icon */}
        <button
          className="absolute top-4 right-4 p-2 rounded-full bg-[#5F4B8B]/40 border border-[#FFA726]/40 hover:bg-[#FFA726]/20 transition"
          title="Edit Profile"
        >
          <Edit size={18} className="text-[#FFA726]" />
        </button>

        {/* Profile Info */}
        <div className="flex items-center gap-6">
          {/* Avatar */}
          <div className="relative group">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center border-2 border-[#5F4B8B] shadow-lg overflow-hidden"
              style={{ backgroundColor: "rgba(95, 75, 139, 0.6)" }}
            >
              {profilePic ? (
                <img
                  src={profilePic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold text-[#FFA726]">
                  {getInitials(user.name)}
                </span>
              )}
            </div>
            {/* Upload */}
            <label className="absolute bottom-0 right-0 bg-[#FFA726] text-xs px-3 py-1 rounded-full text-[#1E1B38] font-semibold cursor-pointer opacity-0 group-hover:opacity-100 transition">
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {/* User Name */}
          <div>
            <h2 className="text-2xl font-bold text-[#F5F5F5]">{user.name}</h2>
            <p className="text-sm text-[#FFB300] mt-1">
              Member since {user.joinedDate}
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {[
            { icon: "📍", text: user.deliveryAddress },
            { icon: "✉️", text: user.email },
            { icon: "📞", text: user.phone },
          ].map((info, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-3 rounded-lg bg-[#5F4B8B]/20 border border-[#5F4B8B]/40 shadow-sm"
            >
              <span className="text-lg">{info.icon}</span>
              <span className="text-[#FFB300]">{info.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          { value: "28", label: "Orders", icon: "📦" },
          { value: "12", label: "Reviews", icon: "⭐" },
          { value: "5", label: "Coupons", icon: "🎫" },
        ].map((stat, i) => (
          <div
            key={i}
            className="rounded-xl p-5 text-center border border-[#5F4B8B]/30 backdrop-blur-lg shadow-md transition-transform duration-300 hover:scale-105"
            style={{ backgroundColor: "rgba(95, 75, 139, 0.25)" }}
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <p className="text-lg font-bold text-[#FFA726]">{stat.value}</p>
            <p className="text-xs text-[#F5F5F5]/80">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div
        className="mt-6 rounded-xl p-1 border border-[#5F4B8B]/30 backdrop-blur-lg"
        style={{ backgroundColor: "rgba(95, 75, 139, 0.25)" }}
      >
        <div className="flex">
          {["orders"].map((tab) => (
            <button
              key={tab}
              className="flex-1 py-3 px-4 font-semibold text-sm rounded-lg transition-all"
              style={{
                backgroundColor: activeTab === tab ? "#FFA726" : "transparent",
                color: activeTab === tab ? "#1E1B38" : "#F5F5F5",
              }}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Orders */}
      <div className="mt-4 space-y-4">
        {activeTab === "orders" &&
          orders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl p-5 border border-[#5F4B8B]/30 backdrop-blur-lg transition-transform duration-300 hover:scale-[1.02] shadow-lg"
              style={{ backgroundColor: "rgba(30, 27, 56, 0.8)" }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-[#F5F5F5]">
                    {order.restaurant}
                  </h3>
                  <p className="text-sm mt-1 text-[#FFB300]">
                    {order.date} • {order.items}
                  </p>
                  <div className="flex items-center mt-2">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        style={{
                          color:
                            i < Math.floor(order.rating)
                              ? "#FFB300"
                              : "#5F4B8B",
                        }}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#FFA726]">{order.price}</p>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#5F4B8B]/40 text-[#FFB300] border border-[#FFB300]/40">
                    {order.status}
                  </span>
                </div>
              </div>
              {/* Actions */}
              <div className="mt-4 flex space-x-3">
                <button className="text-xs py-2 px-4 rounded-full font-semibold bg-[#FFA726] text-[#1E1B38] hover:opacity-90 transition">
                  Reorder
                </button>
                <button className="text-xs py-2 px-4 rounded-full font-semibold border border-[#FFA726] text-[#FFA726] hover:bg-[#FFA726]/10 transition">
                  Rate Order
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default UserProfile;
