import React from 'react';
import PropTypes from 'prop-types';

const Table = ({ children, className = '', ...props }) => {
  return (
    <div className={`overflow-hidden border border-slate-200 rounded-lg ${className}`}>
      <table className="w-full table-auto" {...props}>
        {children}
      </table>
    </div>
  );
};

const TableHeader = ({ children, ...props }) => {
  return (
    <thead className="bg-slate-50" {...props}>
      {children}
    </thead>
  );
};

const TableBody = ({ children, ...props }) => {
  return (
    <tbody className="divide-y divide-slate-200 bg-white" {...props}>
      {children}
    </tbody>
  );
};

const TableRow = ({ children, className = '', ...props }) => {
  return (
    <tr className={`${className}`} {...props}>
      {children}
    </tr>
  );
};

const TableHead = ({ children, className = '', ...props }) => {
  return (
    <th className={`px-3 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider ${className}`} {...props}>
      {children}
    </th>
  );
};

const TableCell = ({ children, className = '', ...props }) => {
  return (
    <td className={`px-3 py-3 text-sm text-slate-900 ${className}`} {...props}>
      {children}
    </td>
  );
};

Table.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

TableHeader.propTypes = {
  children: PropTypes.node.isRequired
};

TableBody.propTypes = {
  children: PropTypes.node.isRequired
};

TableRow.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

TableHead.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

TableCell.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };