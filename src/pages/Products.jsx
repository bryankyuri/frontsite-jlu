import React, { useEffect, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppContext } from '../context/AppContext';
import { useProducts } from '../context/ProductsContext';
import { useProductCategories } from '../hooks/useProductsData';
import ProductCategoryTabs from '../components/ProductCategoryTabs';
import ProductSidebar from '../components/ProductSidebar';
import ProductViewer from '../components/ProductViewer';
import WorkflowSection from '../components/WorkflowSection';
import IndustriesSection from '../components/IndustriesSection';
import Footer from '../components/Footer';
import { useGoogleAnalytics } from '../hooks/useGoogleAnalytics';

const Products = () => {
  const { isMobile, isCartProductListingActive, openQuoteForm } = useContext(AppContext);
  const { activeCategory, selectedProduct, setActiveCategory, setSelectedProduct } = useProducts();
  const { t } = useTranslation();
  const [cartProducts, setCartProducts] = useState([]);

  useGoogleAnalytics();

  // Load cart products from localStorage and listen for updates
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

  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useProductCategories();

  const currentCategory = categories?.find(cat => cat.id === activeCategory);

  // Hardcoded workflow steps with translations
  const workflowSteps = [
    {
      id: 1,
      title: t('products.workflow.step1.title'),
      description: t('products.workflow.step1.description')
    },
    {
      id: 2,
      title: t('products.workflow.step2.title'),
      description: t('products.workflow.step2.description')
    },
    {
      id: 3,
      title: t('products.workflow.step3.title'),
      description: t('products.workflow.step3.description')
    },
    {
      id: 4,
      title: t('products.workflow.step4.title'),
      description: t('products.workflow.step4.description')
    }
  ];

  // Hardcoded industries with translations
  const industries = [
    { id: 1, name: t('products.industries.company1'), image: '/industry1.png' },
    { id: 2, name: t('products.industries.company2'), image: '/industry2.png' },
    { id: 3, name: t('products.industries.company3'), image: '/industry3.png' },
    { id: 4, name: t('products.industries.company4'), image: '/industry4.png' },
    { id: 5, name: t('products.industries.company5'), image: '/industry5.png' },
    { id: 6, name: t('products.industries.company6'), image: '/industry3.png' },
    { id: 7, name: t('products.industries.company7'), image: '/industry2.png' },
    { id: 8, name: t('products.industries.company8'), image: '/industry5.png' }
  ];

  useEffect(() => {
    // Only auto-select first product on desktop, not mobile
    if (!isMobile && currentCategory?.products?.length > 0 && !selectedProduct) {
      setSelectedProduct(currentCategory.products[0]);
    }
  }, [currentCategory, selectedProduct, setSelectedProduct, isMobile]);

  if (categoriesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-[16px] text-[#323232]">Loading products...</p>
      </div>
    );
  }

  if (categoriesError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-[16px] text-[#F73B30]">Error loading products. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white pt-[80px]">
      {/* PAGE TITLE */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-12 pb-8">
        <h1 className="text-[48px] font-bold text-[#242021]">Our Products</h1>
      </div>

      {/* CATEGORY TABS */}
      <ProductCategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* PRODUCT BROWSER */}
      <section className="w-full pb-8 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {isMobile ? (
            // Mobile: Accordion
            <div data-mobile-accordion>
              {currentCategory?.products?.map((product) => {
                const isSelected = selectedProduct?.id === product.id;
                return (
                  <div key={product.id} className="border-b border-[#E5E5E5] overflow-hidden">
                    <button
                      onClick={() => {
                        if (isSelected) {
                          setSelectedProduct(null);
                        } else {
                          setSelectedProduct(product);
                        }
                      }}
                      className="w-full px-4 py-4 bg-white hover:bg-[#F5F5F5] transition-colors flex items-center justify-between"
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
                        <span className={`text-[14px] font-semibold ${isSelected ? 'text-[#F73B30]' : 'text-[#242021]'}`}>
                          {product.name}
                        </span>
                      </div>
                      <span className={`text-[20px] ${isSelected ? 'text-[#F73B30]' : 'text-[#242021]'}`}>
                        {isSelected ? '−' : '+'}
                      </span>
                    </button>
                    {isSelected && (
                      <div className="p-4 bg-white border-t border-[#E5E5E5]">
                        <ProductViewer product={product} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            // Desktop: Sidebar + Viewer
            <div className="flex">
              <div className="w-[447px]">
                <ProductSidebar products={currentCategory?.products} />
              </div>
              <div className="w-[calc(100%-447px)]">
                <ProductViewer product={selectedProduct} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* WORKFLOW SECTION */}
      <WorkflowSection steps={workflowSteps} />

      {/* INDUSTRIES SECTION */}
      <IndustriesSection industries={industries} />
    </div>
  );
};

export default Products;
