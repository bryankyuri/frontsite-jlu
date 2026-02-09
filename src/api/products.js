import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:8000/api';

// Category mapping from backend full names to frontend IDs
const CATEGORY_MAP = {
  'Crushing, Screening & Processing Equipment': 'crushing',
  'Components, Parts & Accessories': 'components',
  'Structural & Sampling Solutions': 'structural'
};

// Category information for frontend
const CATEGORY_INFO = {
  'crushing': {
    name: 'Crushing, Screening & Processing Equipment',
    description: 'Core machinery for material size reduction, sorting, and processing in mining and bulk handling.'
  },
  'components': {
    name: 'Components, Parts & Accessories',
    description: 'Spare parts, wear components, and accessories to maintain, repair, or optimize equipment performance.'
  },
  'structural': {
    name: 'Structural & Sampling Solutions',
    description: 'Supportive frameworks and specialized systems for material sampling and structural integration'
  }
};

/**
 * Fetch all product categories with their products
 */
export const fetchProductCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/public/products`);
    
    if (!response.data.success) {
      throw new Error('Failed to fetch products');
    }
    
    // Transform flat products list into categories structure
    const categoriesMap = new Map();
    
    response.data.data.forEach(product => {
      // Use replace for regex pattern (replaceAll doesn't support regex in some browsers)
      const categoryId = CATEGORY_MAP[product.category] || product.category.toLowerCase().replace(/[^a-z]/g, '');
      
      if (!categoriesMap.has(categoryId)) {
        categoriesMap.set(categoryId, {
          id: categoryId,
          name: CATEGORY_INFO[categoryId]?.name || product.category,
          description: CATEGORY_INFO[categoryId]?.description || '',
          products: []
        });
      }
      
      categoriesMap.get(categoryId).products.push({
        id: product.id,
        name: product.name,
        capacity: product.capacity || '',
        highlightDescription: product.highlight_description || '',
        detailSpecs: product.detailSpecs,
        images: product.images || [],
        tags: product.tags || [],
        display_order: product.display_order || 0,
        isExpandable: true
      });
    });
    
    // Return in specific order
    const order = ['crushing', 'components', 'structural'];
    return order
      .filter(id => categoriesMap.has(id))
      .map(id => categoriesMap.get(id));
  } catch (error) {
    console.error('Error fetching product categories:', error);
    throw error;
  }
};

/**
 * Fetch products by category ID
 */
export const fetchProductsByCategory = async (categoryId) => {
  try {
    const categories = await fetchProductCategories();
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.products : [];
  } catch (error) {
    console.error(`Error fetching products for category ${categoryId}:`, error);
    throw error;
  }
};

/**
 * Fetch single product by ID
 */
export const fetchProductById = async (productId) => {
  try {
    const categories = await fetchProductCategories();
    for (const category of categories) {
      const product = category.products.find(p => p.id === Number.parseInt(productId, 10));
      if (product) {
        return { ...product, categoryId: category.id };
      }
    }
    return null;
  } catch (error) {
    console.error(`Error fetching product ${productId}:`, error);
    throw error;
  }
};

/**
 * Fetch industries data (kept for backward compatibility)
 */
export const fetchIndustries = async () => {
  // Return empty array as industries are now hardcoded in Products.jsx
  return [];
};

/**
 * Fetch workflow steps (kept for backward compatibility)
 */
export const fetchWorkflowSteps = async () => {
  // Return empty array as workflow steps are now hardcoded in Products.jsx
  return [];
};
