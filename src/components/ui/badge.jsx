import React from 'react';
import clsx from 'clsx';

export const Badge = ({ children, className='', variant='default' }) => {
  const variants = {
    default: 'bg-muted/60 text-muted-foreground px-2 py-0.5 rounded-full text-xs',
    secondary: 'bg-secondary/50 text-secondary-foreground px-2.5 py-0.5 rounded-lg text-xs',
  };
  return <span className={clsx(variants[variant] || variants.default, className)}>{children}</span>;
};

export default Badge;
