import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  Clock, 
  CheckCircle, 
  XCircle, 
  ChevronDown,
  ShoppingCart,
  MapPin,
  CreditCard,
  User
} from "lucide-react";

const OrderDetails = () => {
  const [activeTab, setActiveTab] = useState("current");
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);

  // Sample order data
  const orders = {
    current: [
      {
        id: "#ORD-001",
        date: "2024-01-15",
        status: "preparing",
        items: [
          { name: "Margherita Pizza", quantity: 1, price: 14.99 },
          { name: "Garlic Bread", quantity: 2, price: 4.99 }
        ],
        total: 24.97,
        deliveryAddress: "123 Pizza Street, Foodville, CA 12345",
        estimatedDelivery: "30-45 min"
      },
      {
        id: "#ORD-002",
        date: "2024-01-15",
        status: "on-the-way",
        items: [
          { name: "Pepperoni Pizza", quantity: 1, price: 16.99 },
          { name: "Caesar Salad", quantity: 1, price: 8.99 }
        ],
        total: 25.98,
        deliveryAddress: "456 Pasta Ave, Foodville, CA 12345",
        estimatedDelivery: "15-20 min"
      }
    ],
    past: [
      {
        id: "#ORD-003",
        date: "2024-01-14",
        status: "delivered",
        items: [
          { name: "Vegetarian Pizza", quantity: 1, price: 15.99 },
          { name: "Chocolate Brownie", quantity: 2, price: 5.99 }
        ],
        total: 27.97,
        deliveryAddress: "123 Pizza Street, Foodville, CA 12345",
        rating: 4.5
      },
      {
        id: "#ORD-004",
        date: "2024-01-13",
        status: "cancelled",
        items: [
          { name: "BBQ Chicken Pizza", quantity: 1, price: 17.99 }
        ],
        total: 17.99,
        deliveryAddress: "123 Pizza Street, Foodville, CA 12345",
        reason: "Customer request"
      }
    ]
  };

  const menuItems = [
    {
      id: 1,
      name: "Margherita Pizza",
      description: "Classic Italian pizza with fresh tomatoes and mozzarella",
      price: 14.99,
      category: "pizza",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      description: "Spicy pepperoni with mozzarella cheese",
      price: 16.99,
      category: "pizza",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Garlic Bread",
      description: "Freshly baked bread with garlic butter",
      price: 4.99,
      category: "sides",
      image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Caesar Salad",
      description: "Fresh romaine lettuce with Caesar dressing",
      price: 8.99,
      category: "salads",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop"
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "preparing":
        return <Clock className="text-yellow-500" size={20} />;
      case "on-the-way":
        return <Clock className="text-blue-500" size={20} />;
      case "delivered":
        return <CheckCircle className="text-green-500" size={20} />;
      case "cancelled":
        return <XCircle className="text-red-500" size={20} />;
      default:
        return <Clock className="text-gray-500" size={20} />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "preparing":
        return "Preparing your order";
      case "on-the-way":
        return "On the way";
      case "delivered":
        return "Delivered";
      case "cancelled":
        return "Cancelled";
      default:
        return "Processing";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
            <button 
              onClick={() => setShowNewOrderModal(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center"
            >
              <Plus size={20} className="mr-2" />
              New Order
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Search and Filter */}
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search orders..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center">
                <Filter size={16} className="mr-2" />
                Filter
                <ChevronDown size={16} className="ml-2" />
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center">
                Sort
                <ChevronDown size={16} className="ml-2" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("current")}
              className={`px-6 py-4 font-medium ${
                activeTab === "current"
                  ? "text-orange-500 border-b-2 border-orange-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Current Orders
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`px-6 py-4 font-medium ${
                activeTab === "past"
                  ? "text-orange-500 border-b-2 border-orange-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Past Orders
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders[activeTab].map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
              {/* Order Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{order.id}</h3>
                  <p className="text-gray-500 text-sm">{order.date}</p>
                </div>
                <div className="flex items-center mt-2 md:mt-0">
                  {getStatusIcon(order.status)}
                  <span className="ml-2 font-medium">{getStatusText(order.status)}</span>
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t border-b py-4 mb-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between py-2">
                    <div>
                      <span className="font-medium">{item.quantity}x </span>
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">${item.price}</span>
                  </div>
                ))}
              </div>

              {/* Order Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-start">
                  <MapPin size={18} className="text-gray-400 mr-2 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Delivery Address</p>
                    <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CreditCard size={18} className="text-gray-400 mr-2 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Payment Method</p>
                    <p className="text-sm text-gray-600">Credit Card •••• 1234</p>
                  </div>
                </div>
              </div>

              {/* Order Footer */}
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="text-lg font-bold">Total: ${order.total}</div>
                {order.status === "preparing" && (
                  <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg mt-2 md:mt-0">
                    Cancel Order
                  </button>
                )}
                {order.status === "delivered" && (
                  <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg mt-2 md:mt-0">
                    Reorder
                  </button>
                )}
              </div>

              {/* Additional Info */}
              {order.estimatedDelivery && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Estimated delivery: {order.estimatedDelivery}
                  </p>
                </div>
              )}
              {order.rating && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">
                    You rated this order: {order.rating} ★
                  </p>
                </div>
              )}
              {order.reason && (
                <div className="mt-3 p-3 bg-red-50 rounded-lg">
                  <p className="text-sm text-red-700">
                    Cancellation reason: {order.reason}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {orders[activeTab].length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <ShoppingCart size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-500 mb-4">
              {activeTab === "current" 
                ? "You don't have any current orders." 
                : "You don't have any past orders."}
            </p>
            <button 
              onClick={() => setShowNewOrderModal(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg"
            >
              Place Your First Order
            </button>
          </div>
        )}
      </div>

      {/* New Order Modal */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Place New Order</h2>
                <button 
                  onClick={() => setShowNewOrderModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle size={24} />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Menu Items */}
                <div>
                  <h3 className="font-semibold mb-4">Menu</h3>
                  <div className="space-y-4">
                    {menuItems.map((item) => (
                      <div key={item.id} className="flex items-center p-4 border rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg mr-4"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                          <p className="text-orange-500 font-medium">${item.price}</p>
                        </div>
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-lg">
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div>
                  <h3 className="font-semibold mb-4">Order Summary</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between">
                        <span>2x Margherita Pizza</span>
                        <span>$29.98</span>
                      </div>
                      <div className="flex justify-between">
                        <span>1x Garlic Bread</span>
                        <span>$4.99</span>
                      </div>
                    </div>
                    
                    <div className="border-t pt-3 mb-4">
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>$34.97</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Delivery Address</label>
                        <input
                          type="text"
                          className="w-full p-3 border border-gray-300 rounded-lg"
                          placeholder="Enter your address"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">Payment Method</label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg">
                          <option>Credit Card</option>
                          <option>PayPal</option>
                          <option>Cash on Delivery</option>
                        </select>
                      </div>

                      <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium">
                        Place Order - $34.97
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;