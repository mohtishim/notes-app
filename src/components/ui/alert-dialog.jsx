import React from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

export const AlertDialog = ({ children }) => <AlertDialogPrimitive.Root>{children}</AlertDialogPrimitive.Root>;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
export const AlertDialogContent = ({ className='', children }) => (
  <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
    <AlertDialogPrimitive.Content className={clsx('fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card/95 rounded-2xl p-6 shadow-lg w-[95%] max-w-[520px]', className)}>
      {children}
    </AlertDialogPrimitive.Content>
  </AlertDialogPrimitive.Portal>
);

export const AlertDialogHeader = ({ children, className='' }) => <div className={clsx('mb-2', className)}>{children}</div>;
export const AlertDialogTitle = ({ children, className='' }) => <h3 className={clsx('text-lg font-semibold', className)}>{children}</h3>;
export const AlertDialogDescription = ({ children, className='' }) => <div className={clsx('text-sm text-muted-foreground', className)}>{children}</div>;

export const AlertDialogFooter = ({ children, className='' }) => <div className={clsx('mt-4 flex justify-end gap-2', className)}>{children}</div>;

export const AlertDialogCancel = AlertDialogPrimitive.Cancel;
export const AlertDialogAction = AlertDialogPrimitive.Action;
