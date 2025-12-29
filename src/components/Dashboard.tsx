import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import Sidebar from './Sidebar';
import Tickets from './directories/Tickets';
import Users from './directories/Users';
import Departments from './directories/Departments';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const renderContent = (logout: () => void, navigate: (path: string) => void) => {
    switch (activeTab) {
      case 'tickets':
        return <Tickets />;
      case 'users':
        return <Users />;
      case 'departments':
        return <Departments />;
      default:
        return <DashboardHome logout={logout} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <div className="flex h-screen">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <motion.main
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 p-4 md:p-8 overflow-auto"
        >
          {renderContent(logout, navigate)}
        </motion.main>
      </div>
    </div>
  );
};

interface DashboardHomeProps {
  logout: () => void;
  navigate: (path: string) => void;
}

const DashboardHome: React.FC<DashboardHomeProps> = ({ logout, navigate }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="space-y-6"
  >
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to ServiceDesk management system</p>
      </div>
      <button
        onClick={() => {
          logout();
          navigate('/');
        }}
        className="btn-primary bg-red-600 hover:bg-red-700"
      >
        Logout
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="card p-4 md:p-6 animate-fade-in-up"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">Total Tickets</h3>
            <p className="text-2xl md:text-3xl font-bold text-blue-600">127</p>
            <p className="text-sm text-gray-500 mt-1">+12% from last month</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="card p-4 md:p-6 animate-fade-in-up"
        style={{ animationDelay: '0.1s' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">Active Users</h3>
            <p className="text-2xl md:text-3xl font-bold text-green-600">45</p>
            <p className="text-sm text-gray-500 mt-1">+5% from last week</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
        </div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="card p-4 md:p-6 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">Departments</h3>
            <p className="text-2xl md:text-3xl font-bold text-purple-600">8</p>
            <p className="text-sm text-gray-500 mt-1">No changes</p>
          </div>
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
        </div>
      </motion.div>
    </div>

    {/* Recent Activity Section */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="card p-4 md:p-6"
    >
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Recent Activity</h2>
      <div className="space-y-3">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">New ticket created</p>
            <p className="text-xs text-gray-500">2 minutes ago</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">User account activated</p>
            <p className="text-xs text-gray-500">5 minutes ago</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Department updated</p>
            <p className="text-xs text-gray-500">10 minutes ago</p>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

export default Dashboard;