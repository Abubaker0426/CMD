
import { apiClient } from '../client';
import { API_ENDPOINTS } from '../endpoints';
import { LoginResponse, LoginRequest } from '../../types/authService';

//Request type
export const authService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    console.log('Calling API:', API_ENDPOINTS.AUTH.LOGIN);
    console.log('Base URL:', apiClient.defaults.baseURL);
    console.log('Full URL:', apiClient.defaults.baseURL + API_ENDPOINTS.AUTH.LOGIN);

    const { data } = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    console.log('Response:', data);
    return data;
  },
};
