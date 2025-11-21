import React from 'react';
import clsx from 'clsx';

export const Button = React.forwardRef(({ children, className='', variant='default', size='default', ...props }, ref) => {
  const base = 'inline-flex items-center justify-center rounded-2xl font-medium transition-all';
  const sizes = {
    icon: 'h-8 w-8 p-0',
    lg: 'h-11 px-4',
    default: 'h-9 px-3',
  };
  const variants = {
    default: 'bg-card/80 text-foreground border border-border/60 hover:shadow-md',
    outline: 'bg-transparent border border-border/60 hover:bg-primary/10',
    ghost: 'bg-transparent hover:bg-muted/10',
  };
  return (
    <button
      ref={ref}
      className={clsx(base, sizes[size], variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
