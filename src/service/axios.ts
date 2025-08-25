import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create axios instance
const API = axios.create({
  baseURL: process.env.API_BASE_URL, // Replace with your actual API base URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token and logging
API.interceptors.request.use(
  async (config) => {
    // Add auth token
    try {
      const token = await AsyncStorage.getItem('accessToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting token from AsyncStorage:', error);
    }

    // Log the request
    console.log('🚀 API REQUEST:', {
      method: config.method?.toUpperCase(),
      url: `${config.baseURL}${config.url}`,
      headers: config.headers,
      data: config.data,
      timestamp: new Date().toISOString(),
    });

    return config;
  },
  (error) => {
    console.error('❌ REQUEST ERROR:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh and logging
API.interceptors.response.use(
  (response) => {
    // Log successful response
    console.log('✅ API RESPONSE:', {
      status: response.status,
      statusText: response.statusText,
      url: response.config.url,
      method: response.config.method?.toUpperCase(),
      data: response.data,
      timestamp: new Date().toISOString(),
    });
    return response;
  },
  async (error) => {
    // Log error response
    console.error('❌ API ERROR:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      data: error.response?.data,
      message: error.message,
      timestamp: new Date().toISOString(),
    });

    const originalRequest = error.config;

    // If the error is 401 and we haven't already tried to refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        
        if (refreshToken) {
          console.log('🔄 ATTEMPTING TOKEN REFRESH...');
          
          // Try to refresh the token
          const refreshResponse = await axios.post(
            `${API.defaults.baseURL}/auth/refresh-token`,
            { refreshToken }
          );

          if (refreshResponse.data.success) {
            const { accessToken } = refreshResponse.data.data;
            await AsyncStorage.setItem('accessToken', accessToken);
            
            console.log('✅ TOKEN REFRESHED SUCCESSFULLY');
            
            // Retry the original request with new token
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return API(originalRequest);
          }
        }
        
        console.log('❌ TOKEN REFRESH FAILED - CLEARING AUTH DATA');
        // If refresh fails, clear tokens and redirect to login
        await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
        
      } catch (refreshError) {
        // Refresh failed, clear tokens
        console.error('❌ TOKEN REFRESH ERROR:', refreshError);
        await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
      }
    }

    return Promise.reject(error);
  }
);

export default API;