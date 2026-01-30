import { useQuery } from '@tanstack/react-query';
import {
  fetchProductCategories,
  fetchProductsByCategory,
  fetchProductById,
  fetchIndustries,
  fetchWorkflowSteps
} from '../api/products';

/**
 * Hook to fetch all product categories
 */
export const useProductCategories = () => {
  return useQuery({
    queryKey: ['productCategories'],
    queryFn: fetchProductCategories,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

/**
 * Hook to fetch products by category
 */
export const useProductsByCategory = (categoryId) => {
  return useQuery({
    queryKey: ['products', categoryId],
    queryFn: () => fetchProductsByCategory(categoryId),
    enabled: !!categoryId, // Only fetch when categoryId is provided
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to fetch single product
 */
export const useProduct = (productId) => {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchProductById(productId),
    enabled: !!productId,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to fetch industries data
 */
export const useIndustries = () => {
  return useQuery({
    queryKey: ['industries'],
    queryFn: fetchIndustries,
    staleTime: 10 * 60 * 1000, // 10 minutes - rarely changes
  });
};

/**
 * Hook to fetch workflow steps
 */
export const useWorkflowSteps = () => {
  return useQuery({
    queryKey: ['workflowSteps'],
    queryFn: fetchWorkflowSteps,
    staleTime: 10 * 60 * 1000,
  });
};
