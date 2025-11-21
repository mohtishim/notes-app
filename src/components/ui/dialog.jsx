import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import clsx from 'clsx';

export const Dialog = ({ open, onOpenChange, children }) => {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </DialogPrimitive.Root>
  );
};

export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogOverlay = ({ className='' }) => (
  <DialogPrimitive.Overlay className={clsx('fixed inset-0 bg-black/40 backdrop-blur-sm', className)} />
);

export const DialogContent = React.forwardRef(({ className='', children, ...props }, ref) => {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={clsx('fixed left-1/2 top-1/2 w-[95%] max-w-[720px] -translate-x-1/2 -translate-y-1/2 bg-card/95 text-foreground rounded-2xl shadow-elegant p-6', className)}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="sr-only">Close</DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = 'DialogContent';

export const DialogHeader = ({ children, className='' }) => <div className={clsx('mb-2', className)}>{children}</div>;
export const DialogTitle = ({ children, className='' }) => <h2 className={clsx('text-xl font-bold', className)}>{children}</h2>;
export const DialogDescription = ({ children, className='' }) => <p className={clsx('text-sm text-muted-foreground', className)}>{children}</p>;
export const DialogFooter = ({ children, className='' }) => <div className={clsx('mt-4 flex items-center justify-end gap-2', className)}>{children}</div>;
