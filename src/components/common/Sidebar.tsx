import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  FileText,
  Bell,
  User,
  FileCheck,
  AlertTriangle,
  Calendar,
  BarChart3,
  FolderOpen
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/user.types';
import { cn } from '../../utils/cn';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onClose }) => {
  const { user } = useAuth();

  const stakeholderMenuItems = [
    { path: '/stakeholder', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { path: '/stakeholder/upload', label: 'Upload DPR', icon: Upload },
    { path: '/stakeholder/submissions', label: 'My Submissions', icon: FileText },
    { path: '/stakeholder/notifications', label: 'Notifications', icon: Bell },
    { path: '/stakeholder/profile', label: 'Profile', icon: User }
  ];

  const engineerMenuItems = [
    { path: '/engineer', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { path: '/engineer/pending-reviews', label: 'Pending Reviews', icon: FileText },
    { path: '/engineer/approved-projects', label: 'Approved Projects', icon: FileCheck },
    { path: '/engineer/appeals', label: 'Appeals', icon: AlertTriangle },
    { path: '/engineer/schedule-meeting', label: 'Schedule Meeting', icon: Calendar },
    { path: '/engineer/reports', label: 'Reports & Analytics', icon: BarChart3 },
    { path: '/engineer/notifications', label: 'Notifications', icon: Bell },
    { path: '/engineer/profile', label: 'Profile', icon: User }
  ];

  const menuItems =
    user?.role === UserRole.STAKEHOLDER ? stakeholderMenuItems : engineerMenuItems;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && onClose && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 transition-transform duration-300 z-30 overflow-y-auto scrollbar-thin',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'w-64'
        )}
      >
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  )
                }
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
