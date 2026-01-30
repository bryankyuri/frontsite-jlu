import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProducts } from "../context/ProductsContext";
import { AppContext } from "../context/AppContext";

const ProductSidebar = ({ products }) => {
  const {
    selectedProduct,
    expandedProducts,
    setSelectedProduct,
    toggleProductExpansion,
  } = useProducts();
  const { isCartProductListingActive } = useContext(AppContext);

  const [expandedSpecs, setExpandedSpecs] = useState([]);
  const [cartProducts, setCartProducts] = useState([]);

  // Load cart products from localStorage on mount and listen for updates
  useEffect(() => {
    const loadCart = () => {
      const stored = localStorage.getItem('quoteCartProducts');
      if (stored) {
        setCartProducts(JSON.parse(stored));
      } else {
        setCartProducts([]);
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
  }, []);

  // Check if product is in cart
  const isInCart = (productId) => {
    return cartProducts.some(p => p.id === productId);
  };

  // Add product to cart
  const addToCart = (product, e) => {
    e.stopPropagation();
    if (cartProducts.length >= 5) {
      // Show toast notification for max limit
      const toast = document.createElement('div');
      toast.className = 'fixed top-24 right-6 bg-[#242021] text-white px-6 py-3 rounded-[8px] shadow-lg z-[10000] animate-slideIn';
      toast.innerHTML = `
        <div class="flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="10" r="9" stroke="#F59E0B" stroke-width="1.5"/>
            <path d="M10 6V10M10 14H10.01" stroke="#F59E0B" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span class="text-[14px] font-medium">Maximum 5 products can be added</span>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 2000);
      return;
    }
    const updated = [...cartProducts, product];
    setCartProducts(updated);
    localStorage.setItem('quoteCartProducts', JSON.stringify(updated));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Show toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-6 bg-[#242021] text-white px-6 py-3 rounded-[8px] shadow-lg z-[10000] animate-slideIn';
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="10" r="9" stroke="#4ADE80" stroke-width="1.5"/>
          <path d="M6 10L8.5 12.5L14 7" stroke="#4ADE80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="text-[14px] font-medium">Product added to quote</span>
      </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  };

  // Remove product from cart
  const removeFromCart = (productId, e) => {
    e.stopPropagation();
    const updated = cartProducts.filter(p => p.id !== productId);
    setCartProducts(updated);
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

  if (!products || products.length === 0) {
    return null;
  }

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    // Auto-expand when selected
    if (!expandedProducts.includes(product.id)) {
      // Close all others first
      expandedProducts.forEach((id) => {
        toggleProductExpansion(id);
      });
      // Then expand this one
      toggleProductExpansion(product.id);
    }
  };

  const handleToggleExpand = (productId) => {
    const product = products.find((p) => p.id === productId);

    // Close all others and toggle this one
    if (expandedProducts.includes(productId)) {
      toggleProductExpansion(productId); // Close it
      // Also collapse the spec when closing the product
      setExpandedSpecs((prev) => prev.filter((id) => id !== productId));
    } else {
      // Close all and open this one
      expandedProducts.forEach((id) => {
        if (id !== productId) toggleProductExpansion(id);
      });
      toggleProductExpansion(productId);
      // Also select the product to show its image
      setSelectedProduct(product);
    }
  };

  const toggleSpecExpansion = (productId) => {
    setExpandedSpecs((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="w-full bg-white" data-product-sidebar>
      {/* Products Label */}
      <div className="mt-6 mb-6">
        <div className="text-[12px] font-medium text-[#00000080] leading-[120%] px-4 pt-4">
          Products:
        </div>
      </div>

      {/* Product List */}
      <div className="pr-4">
        {products.map((product) => {
          const isActive = selectedProduct?.id === product.id;
          const isExpanded = expandedProducts.includes(product.id);

          return (
            <div
              key={product.id}
              className="border-b border-[#EBE8E1] last:border-b-0"
            >
              {/* Product Name - Clickable */}
              <button
                onClick={() => handleProductClick(product)}
                className={`
                  w-full flex items-center justify-between px-4 py-3 text-left transition-colors
                  ${isExpanded ? "" : "hover:bg-[#EBE8E1]/30"}
                `}
              >
                <div className="flex items-center gap-3 flex-1">
                  {/* Add/Remove Cart Button */}
                  {isCartProductListingActive && (
                    <button
                      onClick={(e) => {
                        if (isInCart(product.id)) {
                          removeFromCart(product.id, e);
                        } else {
                          addToCart(product, e);
                        }
                      }}
                      title={isInCart(product.id) ? "Remove from quote" : "Add to quote"}
                      className="flex-shrink-0 w-6 h-6 rounded-full bg-[#242021] border-2 border-[#242021] flex items-center justify-center hover:bg-white transition-colors group"
                    >
                      {isInCart(product.id) ? (
                        <span className="text-[16px] leading-none text-white group-hover:text-[#242021]">×</span>
                      ) : (
                        <span className="text-[14px] leading-none text-white group-hover:text-[#242021]">+</span>
                      )}
                    </button>
                  )}

                  <span
                    className={`
                    text-[14px] font-medium leading-[130%]
                    ${isExpanded ? "text-[#F73B30]" : "text-[#242021]"}
                  `}
                  >
                    {product.name}
                  </span>
                </div>

                {/* Expand/Collapse Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleExpand(product.id);
                  }}
                  className="ml-2 flex-shrink-0 transition-all duration-200"
                  style={{ transform: isExpanded ? "rotate(-90deg)" : "rotate(0deg)" }}
                >
                  <svg
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 0 }}
                    transition={{ duration: 0.2 }}
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                      stroke={isExpanded ? "#F73B30" : "#242021"}
                      strokeWidth="1.5"
                    />
                    <path
                      d="M8 12H16M16 12L13 9M16 12L13 15"
                      stroke={isExpanded ? "#F73B30" : "#242021"}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </button>

              {/* Expandable Content - Capacity/Specs */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden border-t-[1px] pt-4"
                  >
                    <div className="px-4 pb-3 pt-1">
                      {product.detailSpecs && (
                        <>
                          <div 
                            className="text-[12px] text-[#00000080] leading-[150%] mb-2"
                            dangerouslySetInnerHTML={{ 
                              __html: expandedSpecs.includes(product.id) || product.detailSpecs.length <= 100
                                ? product.detailSpecs
                                : `${product.detailSpecs.substring(0, 100)}...`
                            }}
                          />
                          {product.detailSpecs.length > 100 && (
                            <button
                              onClick={() => toggleSpecExpansion(product.id)}
                              className="text-[12px] text-[#F73B30] font-medium hover:underline"
                            >
                              {expandedSpecs.includes(product.id)
                                ? "Show less"
                                : "Read more"}
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductSidebar;
