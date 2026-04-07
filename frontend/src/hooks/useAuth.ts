'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-hot-toast';

export const useLogin = () => {
  const { login } = useAuth();
  return useMutation({
    mutationFn: (formData: FormData) => authService.login(formData),
    onSuccess: (data) => {
      login(data.access_token);
      toast.success('Logged in successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Login failed');
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: (data: any) => authService.signup(data),
    onSuccess: () => {
      toast.success('Signup successful! Please log in.');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Signup failed');
    },
  });
};

export const useMe = () => {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['me'],
    queryFn: () => authService.getMe(),
    enabled: isAuthenticated,
  });
};
