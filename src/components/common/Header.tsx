import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  User,
  LogOut,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { UserRole } from '../../types/user.types';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNotificationsPath = () => {
    return user?.role === UserRole.STAKEHOLDER
      ? '/stakeholder/notifications'
      : '/engineer/notifications';
  };

  const getProfilePath = () => {
    return user?.role === UserRole.STAKEHOLDER
      ? '/stakeholder/profile'
      : '/engineer/profile';
  };

  const getDashboardPath = () => {
    return user?.role === UserRole.STAKEHOLDER
      ? '/stakeholder/dashboard'
      : '/engineer/dashboard';
  };

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <img
              src="https://nesetu.mdoner.gov.in/vikassetu/public/images/logo.png"
              alt="Ministry of Development of North Eastern Region"
              className="h-12 md:h-14 object-contain"
            />
            <div className="hidden lg:block">
              <h1 className="text-white text-lg font-semibold leading-tight">
                Ministry of Development of North Eastern Region
              </h1>
              <p className="text-blue-200 text-sm">AI-Powered DPR Quality Assessment System</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          {user && (
            <nav className="hidden md:flex items-center space-x-1">
              {/* Notifications */}
              <Link
                to={getNotificationsPath()}
                className="relative px-3 py-2 text-white hover:bg-primary-dark rounded transition-colors"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 bg-error text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              <div className="relative ml-2">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 px-3 py-2 rounded hover:bg-primary-dark transition-colors"
                >
                  <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-white text-sm font-medium">{user.name}</span>
                </button>

                {/* Dropdown Menu */}
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                      </div>
                      <Link
                        to={getProfilePath()}
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors w-full"
                      >
                        <Settings className="h-4 w-4" />
                        <span>Profile Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-error hover:bg-red-50 transition-colors w-full text-left"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </nav>
          )}

          {/* Mobile Menu Button */}
          {user && (
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-white hover:bg-primary-dark rounded"
            >
              {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && user && (
          <div className="md:hidden border-t border-primary-dark py-4">
            <div className="space-y-1">
              <Link
                to={getDashboardPath()}
                className="block px-4 py-2 text-white hover:bg-primary-dark rounded transition-colors"
                onClick={() => setShowMobileMenu(false)}
              >
                Home
              </Link>
              <Link
                to={user.role === UserRole.STAKEHOLDER ? '/stakeholder/submit' : '/engineer/reviews'}
                className="block px-4 py-2 text-white hover:bg-primary-dark rounded transition-colors"
                onClick={() => setShowMobileMenu(false)}
              >
                {user.role === UserRole.STAKEHOLDER ? 'Upload DPR' : 'Reviews'}
              </Link>
              <Link
                to={user.role === UserRole.STAKEHOLDER ? '/stakeholder/projects' : '/engineer/dashboard'}
                className="block px-4 py-2 text-white hover:bg-primary-dark rounded transition-colors"
                onClick={() => setShowMobileMenu(false)}
              >
                {user.role === UserRole.STAKEHOLDER ? 'My Projects' : 'Dashboard'}
              </Link>
              <Link
                to={getNotificationsPath()}
                className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-primary-dark rounded transition-colors"
                onClick={() => setShowMobileMenu(false)}
              >
                <Bell className="h-5 w-5" />
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <span className="ml-auto bg-error text-white text-xs px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </Link>
              <Link
                to={getProfilePath()}
                className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-primary-dark rounded transition-colors"
                onClick={() => setShowMobileMenu(false)}
              >
                <Settings className="h-5 w-5" />
                <span>Profile Settings</span>
              </Link>
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  handleLogout();
                }}
                className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-red-600 rounded transition-colors w-full text-left"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
