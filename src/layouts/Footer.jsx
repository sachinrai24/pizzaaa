import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Utensils, ChevronDown, ChevronUp } from "lucide-react";

function Footer() {
  const [feedback, setFeedback] = useState({
    name: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    info: false,
    hours: false,
    feedback: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback submitted:", feedback);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFeedback({
      name: "",
      message: ""
    });
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <footer className=" text-white py-6 px-4 border-t border-white/20 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        {/* Mobile Accordion */}
        <div className="lg:hidden space-y-4 mb-8">
          {/* Restaurant Info Accordion */}
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
            <button 
              className="flex items-center justify-between w-full text-white font-semibold"
              onClick={() => toggleSection('info')}
            >
              <div className="flex items-center">
                <Utensils size={20} className="text-orange-400 mr-2" />
                <span>Gusto Italiano</span>
              </div>
              {expandedSections.info ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            {expandedSections.info && (
              <div className="mt-4 space-y-3 text-gray-200">
                <p className="text-sm">
                  Authentic Italian cuisine with a modern twist. Experience the taste of Italy in every bite.
                </p>
                <div className="space-y-2">
                  <div className="flex items-start">
                    <MapPin size={16} className="text-orange-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">123 Pasta Street, Foodville, IT 12345</span>
                  </div>
                  <div className="flex items-center">
                    <Phone size={16} className="text-orange-400 mr-2 flex-shrink-0" />
                    <span className="text-sm">(555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <Mail size={16} className="text-orange-400 mr-2 flex-shrink-0" />
                    <span className="text-sm">info@gustoitaliano.com</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Hours Accordion */}
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
            <button 
              className="flex items-center justify-between w-full text-white font-semibold"
              onClick={() => toggleSection('hours')}
            >
              <div className="flex items-center">
                <Clock size={20} className="text-orange-400 mr-2" />
                <span>Opening Hours</span>
              </div>
              {expandedSections.hours ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            {expandedSections.hours && (
              <div className="mt-4 text-gray-200 text-sm space-y-1">
                <div>Monday - Thursday: 11am - 10pm</div>
                <div>Friday - Saturday: 11am - 11pm</div>
                <div>Sunday: 12pm - 9pm</div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Side - Restaurant Details (Desktop) */}
          <div className="hidden lg:block space-y-6 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
            <div className="flex items-center">
              <Utensils size={24} className="text-orange-400 mr-2" />
              <h3 className="text-2xl font-bold">Gusto Italiano</h3>
            </div>
            
            <p className="text-gray-200">
              Authentic Italian cuisine with a modern twist. Experience the taste of Italy in every bite.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin size={18} className="text-orange-400 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-200">123 Pasta Street, Foodville, IT 12345</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="text-orange-400 mr-3 flex-shrink-0" />
                <span className="text-gray-200">(555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="text-orange-400 mr-3 flex-shrink-0" />
                <span className="text-gray-200">info@gustoitaliano.com</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2 text-white flex items-center">
                <Clock size={18} className="text-orange-400 mr-2" />
                Opening Hours
              </h4>
              <div className="text-gray-200 text-sm space-y-1">
                <div>Monday - Thursday: 11am - 10pm</div>
                <div>Friday - Saturday: 11am - 11pm</div>
                <div>Sunday: 12pm - 9pm</div>
              </div>
            </div>
          </div>

          {/* Right Side - Feedback Form */}
          <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
            <div className="lg:hidden mb-4">
              <button 
                className="flex items-center justify-between w-full text-white font-semibold"
                onClick={() => toggleSection('feedback')}
              >
                <div className="flex items-center">
                  <Send size={20} className="text-orange-400 mr-2" />
                  <span>Share Your Feedback</span>
                </div>
                {expandedSections.feedback ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>
            
            <div className="hidden lg:block">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Send size={20} className="text-orange-400 mr-2" />
                Share Your Feedback
              </h3>
            </div>
            
            {(expandedSections.feedback || !expandedSections.feedback) && (
              <>
                {submitted ? (
                  <div className="bg-green-500/20 text-green-200 p-4 rounded-lg border border-green-500/30">
                    Thank you for your feedback! We appreciate your input.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        name="name"
                        value={feedback.name}
                        onChange={handleChange}
                        placeholder="Your Name (Optional)"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 backdrop-blur-sm"
                      />
                    </div>
                    <div>
                      <textarea
                        name="message"
                        value={feedback.message}
                        onChange={handleChange}
                        placeholder="Your feedback..."
                        rows="4"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 backdrop-blur-sm"
                        required
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-500/20"
                    >
                      Send Feedback
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;