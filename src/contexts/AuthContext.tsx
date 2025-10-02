import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types/user.types';
import { AuthContextType } from '../types/auth.types';
import { authenticateStakeholder } from '../data/mockStakeholderProfiles';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
      }
    }

    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: string) => {
    setIsLoading(true);
    try {
      // Authenticate stakeholder if role is stakeholder
      if (role === UserRole.STAKEHOLDER) {
        const profile = authenticateStakeholder(email, password);

        if (!profile) {
          throw new Error('Invalid credentials');
        }

        const mockUser: User = {
          id: profile.id,
          email: profile.email,
          name: profile.name,
          role: UserRole.STAKEHOLDER,
          organization: profile.state,
          phone: profile.phone,
          createdAt: new Date(profile.registrationDate),
          isVerified: true
        };

        const mockToken = 'mock-jwt-token-' + Date.now();

        localStorage.setItem('auth_token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));

        setUser(mockUser);
      } else {
        // Engineer login - mock authentication
        if (email === 'engineer@example.com' && password === 'password123') {
          const mockUser: User = {
            id: 'ENG-001',
            email,
            name: 'Engineer User',
            role: UserRole.ENGINEER,
            organization: 'MDoNER',
            phone: '+91 9876543210',
            createdAt: new Date(),
            isVerified: true
          };

          const mockToken = 'mock-jwt-token-' + Date.now();

          localStorage.setItem('auth_token', mockToken);
          localStorage.setItem('user', JSON.stringify(mockUser));

          setUser(mockUser);
        } else {
          throw new Error('Invalid credentials');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: any) => {
    setIsLoading(true);
    try {
      // Mock registration - replace with actual API call
      const mockUser: User = {
        id: Date.now().toString(),
        email: data.email,
        name: data.name,
        role: data.role as UserRole,
        organization: data.organization,
        phone: data.phone,
        createdAt: new Date(),
        isVerified: false
      };

      const mockToken = 'mock-jwt-token-' + Date.now();

      localStorage.setItem('auth_token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));

      setUser(mockUser);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
