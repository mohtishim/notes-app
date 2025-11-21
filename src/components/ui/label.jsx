import React from 'react';

export const Label = ({ children, className = '', htmlFor }) => {
  return (
    <label htmlFor={htmlFor} className={`block text-sm font-medium ${className}`}>
      {children}
    </label>
  );
};

export default Label;
