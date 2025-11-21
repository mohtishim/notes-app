import React from 'react';
import clsx from 'clsx';

export const Input = React.forwardRef(({ className='', ...props }, ref) => {
  return (
    <input
      ref={ref}
      {...props}
      className={clsx(
        'w-full px-3 py-2 bg-card/80 text-foreground border border-border/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--ring)]',
        className
      )}
    />
  );
});

Input.displayName = 'Input';
export default Input;
