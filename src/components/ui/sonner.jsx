import React from 'react';
import { Toaster as SonnerToaster } from 'sonner';

export const Toaster = (props) => {
  // redner Sonner Toaster with subtle styling; you can pass props if needed
  return <SonnerToaster position="top-center" richColors {...props} />;
};

export default Toaster;
