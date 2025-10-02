import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/user.types';
import Button from './Button';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.nativeEnum(UserRole, { errorMap: () => ({ message: 'Please select a role' }) })
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: UserRole.STAKEHOLDER
    }
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password, data.role);
      toast.success('Login successful!');

      const redirectPath =
        data.role === UserRole.STAKEHOLDER ? '/stakeholder' : '/engineer';

      reset();
      onClose();
      navigate(redirectPath);
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md transform transition-all">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Modal Content */}
          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="mx-auto mb-4 flex justify-center">
                <img
                  src="https://nesetu.mdoner.gov.in/vikassetu/public/images/logo.png"
                  alt="MDoNER Logo"
                  className="h-16 object-contain"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Login to Portal</h2>
              <p className="text-gray-600 mt-1 text-sm">Enter your credentials to access the system</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  {...register('password')}
                  type="password"
                  id="password"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              {/* Role Selection */}
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                  Login As
                </label>
                <select
                  {...register('role')}
                  id="role"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                >
                  <option value={UserRole.STAKEHOLDER}>Stakeholder</option>
                  <option value={UserRole.ENGINEER}>Engineer</option>
                </select>
                {errors.role && (
                  <p className="mt-1 text-xs text-red-600">{errors.role.message}</p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="mr-2 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <a href="/forgot-password" className="text-primary hover:text-primary-dark font-medium">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                className="w-full py-2.5"
                isLoading={isLoading}
              >
                Sign In
              </Button>
            </form>

            {/* Access Information */}
            <div className="mt-6 p-4 bg-blue-50 rounded-md border border-blue-200">
              <p className="text-xs font-semibold text-blue-900 mb-2">Access Information:</p>
              <p className="text-xs text-blue-800 leading-relaxed">
                Login credentials are provided by the Ministry of Development of North Eastern Region.
                If you need access, please contact your regional administrator or the MDoNER IT department.
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mt-3 p-3 bg-green-50 rounded-md border border-green-200">
              <p className="text-xs font-semibold text-green-900 mb-1.5">Demo Credentials:</p>
              <div className="text-xs text-green-800 space-y-1">
                <div>
                  <p className="font-semibold">Arunachal Pradesh:</p>
                  <p>pema.khandu@arunachal.gov.in / password123</p>
                </div>
                <div>
                  <p className="font-semibold">Assam:</p>
                  <p>himanta.sarma@assam.gov.in / password123</p>
                </div>
                <div>
                  <p className="font-semibold">Engineer:</p>
                  <p>engineer@example.com / password123</p>
                </div>
                <p className="text-xs text-green-700 mt-2 italic">See CREDENTIALS.md for all state logins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
