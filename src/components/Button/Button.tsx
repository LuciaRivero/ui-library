import React from 'react';
import type { ButtonProps } from './Button.types';

export const Button = ({ children, variant = 'primary' }: ButtonProps) => {
  return (
    <button className={`btn btn-${variant}`}>
      {children}
    </button>
  );
};
