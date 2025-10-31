import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import paloItLogo from '../assets/palo-it-logo-4aba2e.png';

const Sidebar = () => {
  const navigationItems = [
    { name: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
    { name: 'Emission Factors', href: '/emission-factors', icon: 'document-text', active: true },
    { name: 'Data Query', href: '/data-query', icon: 'chart-bar' },
    { name: 'Currency', href: '/currency', icon: 'currency-dollar' },
    { name: 'Account Management', href: '/account-management', icon: 'user-group' },
    { name: 'Notifications', href: '/notifications', icon: 'bell' },
    { name: 'Settings', href: '/settings', icon: 'cog' },
  ];

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Logo และ Admin */}
      <div className="flex items-center gap-2 p-6 border-b border-slate-200">
        <div className="w-[136px] h-8">
          <img 
            src={paloItLogo} 
            alt="PALO IT Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-slate-900 font-semibold text-base">Admin</span>
      </div>

      {/* Navigation */}
      <div className="flex-1 pt-8 pb-2 px-2 overflow-y-auto">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    item.active || isActive
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon name={item.icon} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Logout Button */}
      <div className="p-4 border-t border-slate-200">
        <button className="flex items-center gap-4 w-full px-4 py-2.5 text-sm text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
          <Icon name="logout" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;