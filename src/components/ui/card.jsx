import React from 'react';
import clsx from 'clsx';

export const Card = ({ children, className='' }) => {
  return <div className={clsx('bg-card/90 border border-border/60 shadow-sm rounded-2xl', className)}>{children}</div>;
};

export const CardHeader = ({ children, className='' }) => <div className={clsx('px-4 py-3', className)}>{children}</div>;
export const CardTitle = ({ children, className='' }) => <h3 className={clsx('text-lg font-semibold', className)}>{children}</h3>;
export const CardDescription = ({ children, className='' }) => <p className={clsx('text-sm text-muted-foreground', className)}>{children}</p>;
export const CardContent = ({ children, className='' }) => <div className={clsx('px-4 py-3', className)}>{children}</div>;
export const CardFooter = ({ children, className='' }) => <div className={clsx('px-4 py-3 border-t border-border/60', className)}>{children}</div>;

export default Card;
