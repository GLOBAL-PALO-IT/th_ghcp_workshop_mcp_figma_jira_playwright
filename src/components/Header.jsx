import React from 'react';
import Icon from './Icon';

const Header = () => {
  return (
    <div className="flex justify-end items-center gap-2 p-2 bg-white border-b border-slate-200">
      {/* Notification Button */}
      <button className="relative flex items-center justify-center w-10 h-10 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
        <Icon name="bell" className="w-4 h-4" />
        {/* Notification Badge */}
        <div className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 bg-green-600 text-white text-xs font-semibold rounded-full">
          3
        </div>
      </button>

      {/* User Profile Button */}
      <button className="flex items-center gap-2 px-3 py-1 h-9 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
        <span className="text-sm font-medium text-slate-900">Admin User</span>
        <div className="flex items-center justify-center w-6 h-6 bg-slate-100 text-slate-900 text-xs font-semibold rounded-full">
          AU
        </div>
      </button>
    </div>
  );
};

export default Header;