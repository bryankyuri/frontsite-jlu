import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../context/AppContext";
import SendQuoteOptionsModal from "./SendQuoteOptionsModal";

const QuoteRequestSidebar = () => {
  const { isQuoteFormOpen, closeQuoteForm, isMobile, activateCartProductListing, deactivateCartProductListing } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phoneNumber: "",
    jobRole: "",
    agreeToTerms: false,
  });

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load cart products from localStorage
  useEffect(() => {
    const loadCart = () => {
      const stored = localStorage.getItem('quoteCartProducts');
      if (stored) {
        setSelectedProducts(JSON.parse(stored));
      } else {
        setSelectedProducts([]);
      }
    };

    loadCart();

    // Listen for storage events (from other tabs/windows)
    window.addEventListener('storage', loadCart);
    
    // Listen for custom cart update events (from same window)
    window.addEventListener('cartUpdated', loadCart);

    return () => {
      window.removeEventListener('storage', loadCart);
      window.removeEventListener('cartUpdated', loadCart);
    };
  }, [isQuoteFormOpen]); // Reload when sidebar opens

  // Remove product from cart
  const removeProduct = (productId) => {
    const updated = selectedProducts.filter(p => p.id !== productId);
    setSelectedProducts(updated);
    localStorage.setItem('quoteCartProducts', JSON.stringify(updated));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Show toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-6 bg-[#242021] text-white px-6 py-3 rounded-[8px] shadow-lg z-[10000] animate-slideIn';
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="10" r="9" stroke="#F73B30" stroke-width="1.5"/>
          <path d="M7 7L13 13M13 7L7 13" stroke="#F73B30" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        <span class="text-[14px] font-medium">Product removed from quote</span>
      </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  };

  const handleAddProductsClick = () => {
    if (location.pathname === '/solutions-products') {
      // Already on the products page, just activate the cart
      activateCartProductListing();
      closeQuoteForm();
      
      // Highlight product list after a brief delay
      setTimeout(() => {
        const productSidebar = document.querySelector('[data-product-sidebar]');
        const mobileAccordion = document.querySelector('[data-mobile-accordion]');
        const targetElement = isMobile ? mobileAccordion : productSidebar;
        
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetElement.style.backgroundColor = 'rgba(245, 200, 66, 0.15)';
          targetElement.style.transition = 'background-color 0.3s ease';
          
          setTimeout(() => {
            targetElement.style.backgroundColor = '';
          }, 2000);
        }
      }, 300);
    } else {
      // Navigate to products page and activate cart
      activateCartProductListing();
      closeQuoteForm();
      navigate('/solutions-products');
      
      // Highlight product list after navigation and render
      setTimeout(() => {
        const productSidebar = document.querySelector('[data-product-sidebar]');
        const mobileAccordion = document.querySelector('[data-mobile-accordion]');
        const targetElement = isMobile ? mobileAccordion : productSidebar;
        
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetElement.style.backgroundColor = 'rgba(245, 200, 66, 0.15)';
          targetElement.style.transition = 'background-color 0.3s ease';
          
          setTimeout(() => {
            targetElement.style.backgroundColor = '';
          }, 2000);
        }
      }, 500);
    }
  };

  useEffect(() => {
    // Prevent body scroll when sidebar is open
    if (isQuoteFormOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isQuoteFormOpen]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    if (selectedProducts.length === 0) {
      alert('Please select at least one product');
      return;
    }

    // Open modal to choose send method
    setIsModalOpen(true);
  };

  const handleSendComplete = () => {
    setIsModalOpen(false);
    // Reset form after successful send
    setFormData({
      fullName: "",
      companyName: "",
      email: "",
      phoneNumber: "",
      jobRole: "",
      agreeToTerms: false,
    });
    // Close the quote form
    closeQuoteForm();
  };

  return (
    <AnimatePresence>
      {isQuoteFormOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeQuoteForm}
            className="fixed inset-0 bg-black/50 z-[9998]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: isMobile ? 0 : "100%", y: isMobile ? "100%" : 0 }}
            animate={{ x: 0, y: 0 }}
            exit={{ x: isMobile ? 0 : "100%", y: isMobile ? "100%" : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`
              fixed bg-[#323232] z-[9999] overflow-y-auto
              ${
                isMobile
                  ? "inset-0"
                  : "top-0 right-0 bottom-0 w-full max-w-[456px] shadow-2xl"
              }
            `}
          >
            {/* Header */}
            <div className="sticky top-0 bg-[#323232] z-10 px-6 py-4 flex items-center justify-between border-b border-white/10 ">
              <button
                onClick={() => {
                  closeQuoteForm();
                  deactivateCartProductListing();
                }}
                className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
              >
                <div className="rotate-180">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="11.5"
                      stroke="white"
                      strokeOpacity="0.2"
                    />
                    <path
                      d="M8 12H16M8 12L12 8M8 12L12 16"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-[14px] font-medium">Hide</span>
              </button>

              <button className="text-white text-[14px] font-medium hover:text-white/80 transition-colors">
                Request a Quote
              </button>
            </div>

            {/* Content */}
            <div className="px-6 py-8">
              {/* Title */}
              <h2 className="text-[28px] lg:text-[32px] font-bold text-white leading-[120%] mb-4">
                Get Pricing & Details
                <br />
                for Your Project
              </h2>

              <p className="text-[12px] text-white/70 leading-[120%] mb-8">
                We make it easy to find the right conveyor solution for your
                operation. Select the products or systems you're interested in,
                tell us about your requirements, and our team will prepare a
                tailored quote.
              </p>

              {/* Selected Products */}
              <div className="mb-6">
                <p className="text-[14px] text-white/70 mb-3">
                  Selected Products:
                </p>
                
                {/* Product List */}
                {selectedProducts.length > 0 && (
                  <div className="mb-3 space-y-2">
                    {selectedProducts.map((product) => (
                      <div 
                        key={product.id}
                        className="flex items-center gap-3 bg-white/10 rounded-[8px] p-3 group hover:bg-white/15 transition-colors"
                      >
                        {/* Product Image */}
                        <div className="w-12 h-12 bg-[#EBE8E1] rounded-[4px] flex-shrink-0 overflow-hidden">
                          <img 
                            src={product.images?.[0] || '/prd-1.png'} 
                            alt={product.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        
                        {/* Product Name */}
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-medium text-white truncate">
                            {product.name}
                          </p>
                        </div>
                        
                        {/* Remove Button */}
                        <button
                          onClick={() => removeProduct(product.id)}
                          className="flex-shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#F73B30] hover:border-[#F73B30] transition-colors group"
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 2L10 10M10 2L2 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <button 
                  type="button"
                  onClick={handleAddProductsClick}
                  className="w-full bg-[#F5C842] hover:bg-[#F5C842]/90 text-[#242021] font-medium text-[14px] py-4 px-6 rounded-[8px] transition-colors"
                >
                  Add Products From Listing
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <p className="text-[14px] text-white/70 mb-4">
                  Tell Us About Your Needs:
                </p>

                {/* Full Name */}
                <div className="mb-4">
                  <label className="block text-[14px] text-white/90 mb-2">
                    Full Name<span className="text-[#F73B30]">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-white/20 rounded-[8px] px-4 py-3 text-white text-[14px] placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                {/* Company Name */}
                <div className="mb-4">
                  <label className="block text-[14px] text-white/90 mb-2">
                    Company Name<span className="text-[#F73B30]">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-white/20 rounded-[8px] px-4 py-3 text-white text-[14px] placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="mb-4">
                  <label className="block text-[14px] text-white/90 mb-2">
                    Email Address<span className="text-[#F73B30]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-white/20 rounded-[8px] px-4 py-3 text-white text-[14px] placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                {/* Phone Number */}
                <div className="mb-4">
                  <label className="block text-[14px] text-white/90 mb-2">
                    Phone Number<span className="text-[#F73B30]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-white/20 rounded-[8px] px-4 py-3 text-white text-[14px] placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                {/* Job Role */}
                <div className="mb-6">
                  <label className="block text-[14px] text-white/90 mb-2">
                    Job Role<span className="text-[#F73B30]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="jobRole"
                      value={formData.jobRole}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-transparent border border-white/20 rounded-[8px] px-4 py-3 text-white text-[14px] focus:outline-none focus:border-white/40 transition-colors appearance-none cursor-pointer [&>option]:text-black [&>option]:bg-white"
                    >
                      <option value="" disabled className="text-white/30">
                        Select...
                      </option>
                      <option value="Engineer">Engineer</option>
                      <option value="Project Manager">Project Manager</option>
                      <option value="Procurement">Procurement</option>
                      <option value="Operations Manager">
                        Operations Manager
                      </option>
                      <option value="Business Owner">Business Owner</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="12" cy="12" r="11.5" fill="white" />
                        <path
                          d="M8 10L12 14L16 10"
                          stroke="#323232"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Terms Agreement */}
                <div className="mb-6">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleInputChange}
                        required
                        className="peer sr-only"
                      />
                      <div className={`w-5 h-5 border-2 rounded-[4px] group-hover:border-white/40 transition-all flex items-center justify-center ${
                        formData.agreeToTerms 
                          ? 'bg-[#F5C842] border-[#F5C842]' 
                          : 'border-white/20'
                      }`}>
                        {formData.agreeToTerms && (
                          <svg
                            className="w-3 h-3 text-[#242021]"
                            viewBox="0 0 12 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M1 5L4.5 8.5L11 1.5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-[12px] text-white/70 leading-[150%]">
                      I agree to the Terms of Use and the use of my personal
                      information as described in the Privacy Statement.
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!formData.agreeToTerms}
                  className="w-full bg-[#F5C842] hover:bg-[#F5C842]/90 disabled:bg-[#F5C842]/50 disabled:cursor-not-allowed text-[#242021] font-medium text-[16px] py-4 px-6 rounded-[8px] transition-colors flex items-center justify-center gap-2"
                >
                  Submit Request
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 10H16M16 10L11 5M16 10L11 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            </div>
          </motion.div>

          {/* Send Options Modal */}
          <SendQuoteOptionsModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            formData={formData}
            selectedProducts={selectedProducts}
            targetEmail="projects@jasalaksautama.co.id"
            targetWhatsApp="6282117838346"
            onSendComplete={handleSendComplete}
          />
        </>
      )}
    </AnimatePresence>
  );
};

export default QuoteRequestSidebar;
