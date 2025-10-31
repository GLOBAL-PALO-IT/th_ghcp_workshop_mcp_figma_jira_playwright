import React from 'react';
import PropTypes from 'prop-types';

// Import icons จาก Figma
import dashboardIcon from '../assets/icons/dashboard-icon.png';
import documentTextIcon from '../assets/icons/document-text-icon.png';
import chartBarIcon from '../assets/icons/chart-bar-icon.png';
import currencyDollarIcon from '../assets/icons/currency-dollar-icon.png';
import userGroupIcon from '../assets/icons/user-group-icon.png';
import bellIcon from '../assets/icons/bell-icon.png';
import cogIcon from '../assets/icons/cog-icon.png';
import logoutIcon from '../assets/icons/logout-icon.png';
import notificationIcon from '../assets/icons/notification-icon.png';
import searchIcon from '../assets/icons/search-icon.svg';
import filterIcon from '../assets/icons/filter-icon.svg';
import chevronDownIcon from '../assets/icons/chevron-down-icon.svg';
import sortIcon from '../assets/icons/sort-icon.svg';
import importIcon from '../assets/icons/import-icon.svg';
import exportIcon from '../assets/icons/export-icon.svg';
import eyeIcon from '../assets/icons/eye-icon.svg';
import moreHorizontalIcon from '../assets/icons/more-horizontal-icon.svg';
import menuIcon from '../assets/icons/menu-icon.png';

const iconMap = {
  dashboard: dashboardIcon,
  'document-text': documentTextIcon,
  'chart-bar': chartBarIcon,
  'currency-dollar': currencyDollarIcon,
  'user-group': userGroupIcon,
  bell: bellIcon,
  cog: cogIcon,
  logout: logoutIcon,
  notification: notificationIcon,
  search: searchIcon,
  filter: filterIcon,
  'chevron-down': chevronDownIcon,
  sort: sortIcon,
  import: importIcon,
  export: exportIcon,
  eye: eyeIcon,
  'more-horizontal': moreHorizontalIcon,
  menu: menuIcon
};

const Icon = ({ name, className = 'w-4 h-4', alt = '' }) => {
  const iconSrc = iconMap[name];
  
  if (!iconSrc) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  
  return (
    <img 
      src={iconSrc} 
      alt={alt || `${name} icon`}
      className={className}
    />
  );
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
  alt: PropTypes.string
};

export default Icon;