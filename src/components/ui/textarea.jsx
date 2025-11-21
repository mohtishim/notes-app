import React from 'react';
import clsx from 'clsx';

export const Textarea = React.forwardRef(({ className='', ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      {...props}
      className={clsx(
        'w-full px-3 py-3 bg-card/80 text-foreground border border-border/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--ring)]',
        className
      )}
    />
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
