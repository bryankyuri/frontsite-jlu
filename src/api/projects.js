const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:8000/api';

/**
 * Fetch all published projects from backend API
 */
export const fetchPublicProjects = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/public/projects`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch projects');
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error('API returned unsuccessful response');
    }
    
    return data.data;
  } catch (error) {
    console.error('Error fetching public projects:', error);
    throw error;
  }
};
