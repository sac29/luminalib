'use client';

import { useQuery } from '@tanstack/react-query';
import { recommendationsService } from '@/services/recommendations.service';
import { useAuth } from '@/context/AuthContext';

export const useRecommendations = () => {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['recommendations'],
    queryFn: () => recommendationsService.getRecommendations(),
    enabled: isAuthenticated,
  });
};
