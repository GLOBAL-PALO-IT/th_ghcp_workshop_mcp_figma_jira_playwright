import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Tabs = ({ defaultValue, children, className = '', onValueChange }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <div className={`${className}`}>
      <div className="mt-2">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) {
            return child;
          }

          if (child.type === TabsList) {
            return React.cloneElement(child, { activeTab, setActiveTab, onValueChange });
          }

          if (child.type === TabsContent) {
            return React.cloneElement(child, { activeTab });
          }

          return child;
        })}
      </div>
    </div>
  );
};

const TabsList = ({ children, activeTab, setActiveTab, onValueChange }) => {
  return (
    <div className="inline-flex p-1.5 bg-slate-100 rounded-md" role="tablist">
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { activeTab, setActiveTab, onValueChange })
      )}
    </div>
  );
};

const TabsTrigger = ({ value, children, activeTab, setActiveTab, onValueChange }) => {
  const isActive = activeTab === value;
  
  return (
    <button
      role="tab"
      aria-selected={isActive}
      onClick={() => {
        setActiveTab(value);
        if (onValueChange) {
          onValueChange(value);
        }
      }}
      className={`px-3 py-1.5 text-sm font-medium transition-all ${
        isActive
          ? 'bg-white text-slate-900 shadow-sm rounded'
          : 'text-slate-600 hover:text-slate-900 rounded'
      }`}
    >
      {children}
    </button>
  );
};

const TabsContent = ({ value, children, activeTab }) => {
  if (activeTab !== value) return null;
  return <div>{children}</div>;
};

Tabs.propTypes = {
  defaultValue: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  onValueChange: PropTypes.func
};

TabsList.propTypes = {
  children: PropTypes.node.isRequired,
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func,
  onValueChange: PropTypes.func
};

TabsTrigger.propTypes = {
  value: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func,
  onValueChange: PropTypes.func
};

TabsContent.propTypes = {
  value: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  activeTab: PropTypes.string
};

export { Tabs, TabsList, TabsTrigger, TabsContent };