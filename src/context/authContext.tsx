import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from '../service/axios'; // Your configured axios instance

// Define types for user and context
type User = {
  id: string;
  email: string;
  fullName?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: string;
  bio?: string;
  avatar?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
} | null;

interface AuthResult {
  success: boolean;
  error?: string;
}

interface AuthContextType {
  user: User;
  loading: boolean;
  isAuthenticated: boolean;
  requestSignupOtp: (email: string) => Promise<AuthResult>;
  requestLoginOtp: (email: string) => Promise<AuthResult>;
  verifySignupOtp: (
    email: string,
    otp: string,
    fullName?: string,
  ) => Promise<AuthResult>;
  verifyLoginOtp: (email: string, otp: string) => Promise<AuthResult>;
  resendOtp: (email: string, type: 'signup' | 'login') => Promise<AuthResult>;
  updateProfile: (profileData: Partial<User>) => Promise<AuthResult>;
  refreshAccessToken: () => Promise<AuthResult>;
  signout: () => Promise<void>;
  deactivateAccount: () => Promise<AuthResult>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
  isAuthenticated: false,
  requestSignupOtp: async () => ({success: false}),
  requestLoginOtp: async () => ({success: false}),
  verifySignupOtp: async () => ({success: false}),
  verifyLoginOtp: async () => ({success: false}),
  resendOtp: async () => ({success: false}),
  updateProfile: async () => ({success: false}),
  refreshAccessToken: async () => ({success: false}),
  signout: async () => {},
  deactivateAccount: async () => ({success: false}),
});

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({children}: AuthProviderProps) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Computed property for authentication status
  const isAuthenticated = Boolean(user);

  // Load user from AsyncStorage on app start
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const token = await AsyncStorage.getItem('accessToken');

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
          // Verify token is still valid by fetching profile
          await getProfile();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        // Clear invalid data
        await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Get user profile
  const getProfile = async (): Promise<AuthResult> => {
    try {
      const response = await API.get('/auth/profile');
      if (response.data.success) {
        const userData = response.data.data.user;
        setUser(userData);
        await AsyncStorage.setItem('user', JSON.stringify(userData));
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Failed to get profile',
        };
      }
    } catch (error: any) {
      console.error('Failed to get profile:', error);
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.message ||
          'Failed to get profile',
      };
    }
  };

  // Request OTP for signup
  const requestSignupOtp = async (email: string): Promise<AuthResult> => {
    try {
      const response = await API.post('/auth/signup/send-otp', {email});
      if (response.data.success) {
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Failed to send OTP',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || 'Failed to send OTP';
      return {success: false, error: message};
    }
  };

  // Request OTP for login
  const requestLoginOtp = async (email: string): Promise<AuthResult> => {
    try {
      const response = await API.post('/auth/login/send-otp', {email});
      if (response.data.success) {
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Failed to send OTP',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || 'Failed to send OTP';
      return {success: false, error: message};
    }
  };

  // Verify OTP and complete signup
  const verifySignupOtp = async (
    email: string,
    otp: string,
    fullName?: string,
  ): Promise<AuthResult> => {
    try {
      const payload: any = {email, otp};
      if (fullName) {
        payload.fullName = fullName;
      }

      const response = await API.post('/auth/signup/verify-otp', payload);

      if (response.data.success) {
        const {accessToken, refreshToken, user: userData} = response.data.data;

        // Store tokens and user data
        await AsyncStorage.setItem('accessToken', accessToken);
        await AsyncStorage.setItem('refreshToken', refreshToken);
        await AsyncStorage.setItem('user', JSON.stringify(userData));

        setUser(userData);
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Signup verification failed',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Signup verification failed';
      return {success: false, error: message};
    }
  };

  // Verify OTP and complete login
  const verifyLoginOtp = async (
    email: string,
    otp: string,
  ): Promise<AuthResult> => {
    try {
      const response = await API.post('/auth/login/verify-otp', {email, otp});

      if (response.data.success) {
        const {
          // accessToken,
          // refreshToken,
          tokens: {accessToken, refreshToken},
          user: userData,
        } = response.data.data;

        // Store tokens and user data
        console.log('accessToken', accessToken, refreshToken, userData);

        await AsyncStorage.setItem('accessToken', accessToken);
        if (refreshToken) {
          await AsyncStorage.setItem('refreshToken', refreshToken);
        }
        await AsyncStorage.setItem('user', JSON.stringify(userData));

        setUser(userData);
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Login verification failed',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Login verification failed';
      return {success: false, error: message};
    }
  };

  // Resend OTP
  const resendOtp = async (
    email: string,
    type: 'signup' | 'login',
  ): Promise<AuthResult> => {
    try {
      const response = await API.post('/auth/resend-otp', {email, type});
      if (response.data.success) {
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Failed to resend OTP',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to resend OTP';
      return {success: false, error: message};
    }
  };

  // Update user profile
  const updateProfile = async (
    profileData: Partial<User> | FormData,
  ): Promise<AuthResult> => {
    try {
      let config = {};

      // Check if profileData is FormData (for file uploads)
      if (profileData instanceof FormData) {
        config = {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        };
      }

      const response = await API.put('/auth/profile', profileData, config);

      if (response.data.success) {
        const updatedUser = response.data.data.user;
        setUser(updatedUser);
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Failed to update profile',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to update profile';
      return {success: false, error: message};
    }
  };

  // Refresh access token
  const refreshAccessToken = async (): Promise<AuthResult> => {
    try {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (!refreshToken) {
        return {success: false, error: 'No refresh token available'};
      }

      const response = await API.post('/auth/refresh-token', {refreshToken});

      if (response.data.success) {
        const {accessToken: newAccessToken} = response.data.data;
        await AsyncStorage.setItem('accessToken', newAccessToken);
        return {success: true};
      } else {
        await signout();
        return {success: false, error: 'Token refresh failed'};
      }
    } catch (error) {
      // If refresh fails, logout user
      await signout();
      return {success: false, error: 'Token refresh failed'};
    }
  };

  // Sign out user
  const signout = async (): Promise<void> => {
    try {
      // Try to logout on server (optional, won't fail if it doesn't work)
      try {
        await API.post('/auth/logout');
      } catch (error) {
        console.log('Server logout failed, continuing with local logout');
      }
    } finally {
      // Always clear local data
      await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
      setUser(null);
    }
  };

  // Deactivate account
  const deactivateAccount = async (): Promise<AuthResult> => {
    try {
      const response = await API.delete('/auth/deactivate');

      if (response.data.success) {
        // Clear all data after successful deactivation
        await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
        setUser(null);
        return {success: true};
      } else {
        return {
          success: false,
          error: response.data.message || 'Failed to deactivate account',
        };
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to deactivate account';
      return {success: false, error: message};
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        requestSignupOtp,
        requestLoginOtp,
        verifySignupOtp,
        verifyLoginOtp,
        resendOtp,
        updateProfile,
        refreshAccessToken,
        signout,
        deactivateAccount,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
