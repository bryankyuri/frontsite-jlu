import axios from 'axios';

const API_BASE_URL = '/data'; // For development with public folder

/**
 * Fetch all product categories with their products
 */
export const fetchProductCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products.json`);
    return response.data.categories;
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
    const response = await axios.get(`${API_BASE_URL}/products.json`);
    const category = response.data.categories.find(cat => cat.id === categoryId);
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
    const response = await axios.get(`${API_BASE_URL}/products.json`);
    for (const category of response.data.categories) {
      const product = category.products.find(p => p.id === parseInt(productId));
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
 * Fetch industries data
 */
export const fetchIndustries = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products.json`);
    return response.data.industries;
  } catch (error) {
    console.error('Error fetching industries:', error);
    throw error;
  }
};

/**
 * Fetch workflow steps
 */
export const fetchWorkflowSteps = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products.json`);
    return response.data.workflowSteps;
  } catch (error) {
    console.error('Error fetching workflow steps:', error);
    throw error;
  }
};
