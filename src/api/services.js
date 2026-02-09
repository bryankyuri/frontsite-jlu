import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:8000/api';

/**
 * Fetch all service groups with their service items
 * Returns data grouped by service group for accordion display
 */
export const fetchServiceGroups = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/public/service-groups`);
    
    if (!response.data.success) {
      throw new Error('Failed to fetch service groups');
    }
    
    // Transform the data for frontend consumption
    return response.data.data.map(group => ({
      id: group.id,
      name: group.name,
      displayOrder: group.display_order,
      items: (group.service_items || []).map(item => ({
        id: item.id,
        title: item.title,
        description: item.description,
        displayOrder: item.display_order
      }))
    }));
  } catch (error) {
    console.error('Error fetching service groups:', error);
    throw error;
  }
};

/**
 * Fetch all services as a flat list (alternative endpoint)
 */
export const fetchServices = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/public/services`);
    
    if (!response.data.success) {
      throw new Error('Failed to fetch services');
    }
    
    // Transform the data for frontend consumption
    return response.data.data.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      displayOrder: item.display_order,
      group: item.service_group ? {
        id: item.service_group.id,
        name: item.service_group.name
      } : null
    }));
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

/**
 * Get a single service group by ID with its items
 */
export const fetchServiceGroupById = async (groupId) => {
  try {
    const groups = await fetchServiceGroups();
    return groups.find(g => g.id === parseInt(groupId)) || null;
  } catch (error) {
    console.error('Error fetching service group:', error);
    throw error;
  }
};

export default {
  fetchServiceGroups,
  fetchServices,
  fetchServiceGroupById
};
