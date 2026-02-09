import { useQuery } from '@tanstack/react-query';
import {
  fetchServiceGroups,
  fetchServices,
  fetchServiceGroupById
} from '../api/services';

/**
 * Hook to fetch all service groups with their items
 * This is the primary hook for the Services accordion display
 */
export const useServiceGroups = () => {
  return useQuery({
    queryKey: ['serviceGroups'],
    queryFn: fetchServiceGroups,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

/**
 * Hook to fetch all services as a flat list
 */
export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: fetchServices,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

/**
 * Hook to fetch a single service group by ID
 */
export const useServiceGroup = (groupId) => {
  return useQuery({
    queryKey: ['serviceGroup', groupId],
    queryFn: () => fetchServiceGroupById(groupId),
    enabled: !!groupId,
    staleTime: 5 * 60 * 1000,
  });
};

export default {
  useServiceGroups,
  useServices,
  useServiceGroup
};
