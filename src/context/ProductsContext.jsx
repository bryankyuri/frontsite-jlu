import React, { createContext, useState, useContext } from 'react';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [activeCategory, setActiveCategoryState] = useState('crushing');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [expandedProducts, setExpandedProducts] = useState([1]); // First product expanded by default

  // Helper function to select a product
  const selectProduct = (product) => {
    setSelectedProduct(product); // Allow null to deselect
  };

  // Helper function to toggle product expansion
  const toggleProductExpansion = (productId) => {
    setExpandedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Helper function to change category
  const changeCategory = (categoryId) => {
    setActiveCategoryState(categoryId);
    setSelectedProduct(null);
    setExpandedProducts([]);
  };

  const value = {
    // State
    activeCategory,
    selectedProduct,
    expandedProducts,
    
    // Actions
    setActiveCategory: changeCategory,
    setSelectedProduct: selectProduct,
    toggleProductExpansion
  };

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductsProvider');
  }
  return context;
};
