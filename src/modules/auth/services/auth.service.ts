import api from '../../../lib/api-client';
import { LoginFormValues, SignupFormValues, ForgotPasswordFormValues, ResetPasswordFormValues } from '../schemas/auth.schema';

// Response type
export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user?: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      role: string;
    };
    token?: string;
  };
}

// Auth service for handling API requests
export const AuthService = {
  // Register a new user
  signup: async (data: SignupFormValues): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>('/signup', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred during signup',
      };
    }
  },

  // Log in a user
  login: async (data: LoginFormValues): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>('/login', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred during login',
      };
    }
  },

  // Logout user
  logout: async (): Promise<AuthResponse> => {
    try {
      const response = await api.get<AuthResponse>('/logout');
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred during logout',
      };
    }
  },

  // Verify email
  verifyEmail: async (token: string): Promise<AuthResponse> => {
    try {
      const response = await api.get<AuthResponse>(`/verify-email/${token}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred during email verification',
      };
    }
  },

  // Request password reset
  requestPasswordReset: async (data: ForgotPasswordFormValues): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>('/forget-password', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred during password reset request',
      };
    }
  },

  // Reset password
  resetPassword: async (data: ResetPasswordFormValues): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(`/password-reset/${data.token}`, {
        password: data.password,
        confirmPassword: data.confirmPassword,
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred during password reset',
      };
    }
  },

  // Check if user is authenticated
  getCurrentUser: async (): Promise<AuthResponse> => {
    try {
      const response = await api.get<AuthResponse>('/me');
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: error.message || 'An error occurred while fetching user data',
      };
    }
  },

  // Initialize social login
  initiateSocialLogin: (provider: 'google' | 'github' | 'microsoft') => {
    const origin = window.location.origin;
    window.location.href = `${import.meta.env.VITE_API_BASE_URL}/${provider}?redirect_url=${origin}/auth/callback`;
  },
};

export default AuthService;