import React from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  onOpenStats?: () => void;
  onOpenHelp?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenStats, onOpenHelp }) => {
  return (
    <header className="bg-white shadow-lg border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ServiceDesk</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              Dashboard
            </Link>
            <Link to="/users" className="text-gray-600 hover:text-blue-600 transition-colors">
              Users
            </Link>
            <Link to="/departments" className="text-gray-600 hover:text-blue-600 transition-colors">
              Departments
            </Link>
            <Link to="/tickets" className="text-gray-600 hover:text-blue-600 transition-colors">
              Tickets
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            {onOpenStats && (
              <button
                onClick={onOpenStats}
                className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                title="Statistics"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </button>
            )}
            {onOpenHelp && (
              <button
                onClick={onOpenHelp}
                className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                title="Help"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;