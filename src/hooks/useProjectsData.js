import { useQuery } from '@tanstack/react-query';
import { fetchPublicProjects } from '../api/projects';

/**
 * Hook to fetch all published projects
 */
export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: fetchPublicProjects,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};
