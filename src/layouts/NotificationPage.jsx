import React, { useState, useEffect } from 'react';

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Message',
      message: 'You have received a new message from Alex.',
      time: '10 minutes ago',
      read: false,
      icon: '✉️',
      sender: 'Alex Johnson',
      details: 'Please review the design documents by tomorrow afternoon. There are several key decisions that need your input before we can move forward with development.'
    },
    {
      id: 2,
      title: 'Order Shipped',
      message: 'Your order #12345 has been shipped.',
      time: '2 hours ago',
      read: false,
      icon: '📦',
      orderNumber: '#12345',
      tracking: 'TRK-78945612',
      estimatedDelivery: 'September 12, 2023',
      details: 'Your package has been shipped via FastDelivery service. You can track your package using the tracking number provided. The estimated delivery date is September 12, 2023.'
    },
    {
      id: 3,
      title: 'Payment Received',
      message: 'Your payment of $49.99 has been processed.',
      time: '5 hours ago',
      read: true,
      icon: '💰',
      amount: '$49.99',
      method: 'Credit Card',
      date: 'September 5, 2023',
      details: 'Your payment has been successfully processed. The amount of $49.99 was charged to your Visa ending in 4567. You will receive a receipt via email shortly.'
    },
    {
      id: 4,
      title: 'Event Reminder',
      message: 'Your meeting starts in 30 minutes.',
      time: 'Yesterday',
      read: true,
      icon: '📅',
      event: 'Project Kickoff Meeting',
      meetingTime: '10:00 AM - 11:30 AM',
      location: 'Conference Room B',
      details: 'This is the initial kickoff meeting for the new project. Please bring your preliminary ideas and any research you have compiled. The meeting will be led by Sarah from product management.'
    },
    {
      id: 5,
      title: 'Security Alert',
      message: 'New login from unknown device.',
      time: '2 days ago',
      read: true,
      icon: '🔒',
      device: 'Samsung Android Device',
      location: 'Chicago, IL',
      loginTime: '2:43 PM',
      details: 'A new login was detected from a device we don\'t recognize. If this was you, you can ignore this message. If you don\'t recognize this activity, please secure your account immediately.'
    }
  ]);

  const [selectedNotification, setSelectedNotification] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isMobile, setIsMobile] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [justRead, setJustRead] = useState(new Set());

  // Check screen size on component mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const markAsRead = (id) => {
    const updatedNotifications = notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    );
    setNotifications(updatedNotifications);
    
    // Add to justRead set for animation
    setJustRead(prev => new Set(prev).add(id));
    
    // Remove after animation completes
    setTimeout(() => {
      setJustRead(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 2000);
    
    if (selectedNotification && selectedNotification.id === id) {
      setSelectedNotification({...selectedNotification, read: true});
    }
  };

  const markAllAsRead = () => {
    const updatedNotifications = notifications.map(notification => ({ 
      ...notification, 
      read: true 
    }));
    setNotifications(updatedNotifications);
    
    // Add all unread notifications to justRead set for animation
    const unreadIds = notifications
      .filter(n => !n.read)
      .map(n => n.id);
    
    setJustRead(prev => new Set([...prev, ...unreadIds]));
    
    // Remove after animation completes
    setTimeout(() => {
      setJustRead(new Set());
    }, 2000);
    
    if (selectedNotification) {
      setSelectedNotification({...selectedNotification, read: true});
    }
  };

  const handleNotificationClick = (notification) => {
    setSelectedNotification(notification);
    
    // Auto-mark as read when clicking on notification
    if (!notification.read) {
      markAsRead(notification.id);
    }
    
    if (isMobile) {
      setShowDetail(true);
    }
  };

  const handleBackClick = () => {
    setShowDetail(false);
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read;
    if (filter === 'read') return notification.read;
    return true;
  });

  const unreadCount = notifications.filter(notification => !notification.read).length;

  return (
    <div className="min-h-screen lg:3 flex justify-center">
      {/* Animated background elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-bounce delay-1000"></div>
      </div>
      
      <div className="w-full max-w-6xl bg-opacity-5 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-black/30 border border-white/10 overflow-hidden flex flex-col md:flex-row h-full max-h-[95vh] md:max-h-[85vh] z-10 relative">
        
        {/* Notifications List Panel - Hidden on mobile when detail is shown */}
        <div className={`w-full md:w-2/5 lg:w-2/5 xl:w-2/5 p-4 sm:p-5 md:p-6 flex flex-col ${isMobile && showDetail ? 'hidden' : 'flex'}`}>
          {/* Header */}
          <div className="flex justify-between items-center mb-4 sm:mb-5 md:mb-6">
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Notifications</h1>
              {unreadCount > 0 && (
                <span className="ml-2 sm:ml-3 bg-amber-400/90 text-gray-900 text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="px-3 py-1 sm:px-3 sm:py-2 bg-amber-400/90 text-gray-900 rounded-lg font-medium transition-all hover:bg-amber-300/90 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-xs sm:text-sm backdrop-blur-sm"
              >
                <span className="hidden sm:inline">Mark all as read</span>
                <span className="sm:hidden">Mark all</span>
              </button>
            )}
          </div>
          
          {/* Filter Tabs */}
          <div className="flex space-x-2 mb-4 sm:mb-5 md:mb-6">
            <button 
              onClick={() => setFilter('all')}
              className={`px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all backdrop-blur-sm ${
                filter === 'all' 
                  ? 'bg-indigo-600/80 text-white shadow-lg shadow-indigo-500/25' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('unread')}
              className={`px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all backdrop-blur-sm ${
                filter === 'unread' 
                  ? 'bg-amber-500/80 text-gray-900 shadow-lg shadow-amber-500/25' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              Unread
            </button>
            <button 
              onClick={() => setFilter('read')}
              className={`px-3 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all backdrop-blur-sm ${
                filter === 'read' 
                  ? 'bg-emerald-600/80 text-white shadow-lg shadow-emerald-500/25' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              Read
            </button>
          </div>
          
          {/* Notifications Count */}
          <div className="mb-3 sm:mb-4">
            <p className="text-sm sm:text-base text-gray-300">
              {filter === 'all' && `All notifications (${notifications.length})`}
              {filter === 'unread' && `Unread notifications (${unreadCount})`}
              {filter === 'read' && `Read notifications (${notifications.length - unreadCount})`}
            </p>
          </div>
          
          {/* Notifications List */}
          <div className="overflow-y-auto flex-grow p-2 -mr-2">
            <div className="space-y-3">
              {filteredNotifications.map(notification => {
                const isJustRead = justRead.has(notification.id);
                return (
                  <div 
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`p-3 sm:p-4 rounded-xl cursor-pointer backdrop-blur-sm border border-white/10 transform transition-transform duration-300 ${
                      notification.read 
                        ? isJustRead 
                          ? 'bg-emerald-500/10 ring-2 ring-emerald-400/50 border-emerald-400/30' 
                          : 'bg-white/5 hover:bg-white/10' 
                        : 'bg-gradient-to-r from-amber-500/20 to-amber-600/20 border-l-4 border-amber-400 shadow-lg shadow-amber-500/10 hover:from-amber-600/20 hover:to-amber-700/20'
                    } ${selectedNotification && selectedNotification.id === notification.id ? 'ring-2 ring-amber-400/50 scale-[1.02]' : ''} ${
                      isJustRead ? 'animate-pulse' : ''
                    }`}
                  >
                    <div className="flex items-start">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg mr-3 backdrop-blur-sm transition-all duration-300 ${
                        notification.read 
                          ? isJustRead 
                            ? 'bg-emerald-400/80 text-white' 
                            : 'bg-white/10' 
                          : 'bg-amber-400/90'
                      }`}>
                        {notification.icon}
                        {isJustRead && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-5 h-5 bg-emerald-400 rounded-full animate-ping"></div>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h3 className={`text-sm sm:text-base font-semibold truncate ${
                            notification.read 
                              ? isJustRead ? 'text-emerald-200' : 'text-gray-300' 
                              : 'text-white'
                          }`}>
                            {notification.title}
                            {isJustRead && (
                              <span className="ml-2 text-xs text-emerald-400 font-normal">✓ Read</span>
                            )}
                          </h3>
                          <span className={`text-xs whitespace-nowrap ml-2 ${
                            notification.read 
                              ? isJustRead ? 'text-emerald-300' : 'text-amber-300' 
                              : 'text-amber-300'
                          }`}>
                            {notification.time}
                          </span>
                        </div>
                        <p className={`mt-1 text-xs sm:text-sm truncate ${
                          notification.read 
                            ? isJustRead ? 'text-emerald-100' : 'text-gray-400' 
                            : 'text-amber-100'
                        }`}>
                          {notification.message}
                        </p>
                      </div>
                      {!notification.read && (
                        <span className="flex-shrink-0 w-2 h-2 rounded-full bg-amber-400 ml-2 mt-2 animate-pulse"></span>
                      )}
                      {isJustRead && (
                        <div className="flex-shrink-0 ml-2 mt-2 text-emerald-400">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Empty State */}
            {filteredNotifications.length === 0 && (
              <div className="text-center py-8 rounded-xl bg-white/5 backdrop-blur-sm mt-4 border border-white/10">
                <div className="text-4xl mb-3 text-amber-300/80">🔔</div>
                <h3 className="text-lg font-semibold mb-2 text-white">No notifications</h3>
                <p className="text-gray-400 text-sm">We'll notify you when something arrives</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Message Detail Panel - Hidden on mobile when list is shown */}
        <div className={`w-full md:w-3/5 lg:w-3/5 xl:w-3/5 p-4 sm:p-5 md:p-6 flex flex-col ${isMobile && !showDetail ? 'hidden' : 'flex'}`}>
          {/* Mobile back button */}
          {isMobile && (
            <button 
              onClick={handleBackClick}
              className="flex items-center text-amber-300 mb-4 md:hidden px-3 py-2 rounded-lg bg-white/10 backdrop-blur-sm w-fit border border-white/10 hover:bg-white/20 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to list
            </button>
          )}
          
          {selectedNotification ? (
            <>
              <div className="flex justify-between items-start mb-4 sm:mb-5 md:mb-6">
                <div className="flex items-center">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{selectedNotification.title}</h2>
                  {selectedNotification.read && (
                    <span className="ml-3 bg-emerald-400/20 text-emerald-300 text-xs font-medium px-2 py-1 rounded-full backdrop-blur-sm border border-emerald-400/30">
                      ✓ Read
                    </span>
                  )}
                </div>
                <span className="text-xs sm:text-sm text-amber-300">{selectedNotification.time}</span>
              </div>
              
              <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-5 mb-4 sm:mb-5 md:mb-6 border transition-all duration-500 ${
                selectedNotification.read 
                  ? 'border-emerald-400/30 shadow-lg shadow-emerald-500/10' 
                  : 'border-white/10 shadow-lg shadow-black/20'
              }`}>
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mr-4 backdrop-blur-sm transition-all duration-300 ${
                    selectedNotification.read 
                      ? 'bg-emerald-400/80 text-white' 
                      : 'bg-amber-400/90'
                  }`}>
                    {selectedNotification.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Notification Details</h3>
                    <p className="text-gray-400 text-sm">Full message content</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-gray-400 text-sm font-medium mb-1">Summary</h4>
                    <p className="text-white text-sm sm:text-base bg-black/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                      {selectedNotification.message}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-gray-400 text-sm font-medium mb-1">Full Details</h4>
                    <p className="text-gray-300 text-sm sm:text-base bg-black/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                      {selectedNotification.details}
                    </p>
                  </div>
                  
                  {/* Additional details based on notification type */}
                  {selectedNotification.sender && (
                    <div>
                      <h4 className="text-gray-400 text-sm font-medium mb-1">Sender</h4>
                      <p className="text-gray-300 text-sm sm:text-base bg-black/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                        {selectedNotification.sender}
                      </p>
                    </div>
                  )}
                  
                  {selectedNotification.orderNumber && (
                    <div>
                      <h4 className="text-gray-400 text-sm font-medium mb-1">Order Information</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-black/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                        <p className="text-gray-300 text-sm sm:text-base"><span className="text-gray-400">Order #:</span> {selectedNotification.orderNumber}</p>
                        <p className="text-gray-300 text-sm sm:text-base"><span className="text-gray-400">Tracking:</span> {selectedNotification.tracking}</p>
                        <p className="text-gray-300 text-sm sm:text-base"><span className="text-gray-400">Est. Delivery:</span> {selectedNotification.estimatedDelivery}</p>
                      </div>
                    </div>
                  )}
                  
                  {selectedNotification.amount && (
                    <div>
                      <h4 className="text-gray-400 text-sm font-medium mb-1">Payment Information</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-black/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                        <p className="text-gray-300 text-sm sm:text-base"><span className="text-gray-400">Amount:</span> {selectedNotification.amount}</p>
                        <p className="text-gray-300 text-sm sm:text-base"><span className="text-gray-400">Method:</span> {selectedNotification.method}</p>
                        <p className="text-gray-300 text-sm sm:text-base"><span className="text-gray-400">Date:</span> {selectedNotification.date}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-auto">
                {!selectedNotification.read && (
                  <button 
                    onClick={() => markAsRead(selectedNotification.id)}
                    className="w-full py-3 bg-amber-400/90 text-gray-900 rounded-xl font-medium transition-all hover:bg-amber-300/90 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm sm:text-base backdrop-blur-sm shadow-lg shadow-amber-500/25 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="text-5xl mb-4 text-amber-300/80">📨</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Select a notification</h3>
              <p className="text-gray-400 text-sm sm:text-base max-w-md">Choose a notification from the list to view its full content and details here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;