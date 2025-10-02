import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../components/common/Footer';

const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Outlet />
      <Footer />
    </div>
  );
};

export default PublicLayout;
