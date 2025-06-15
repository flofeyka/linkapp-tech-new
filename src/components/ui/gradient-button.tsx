
import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

const GradientButton = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className,
  ...props 
}: GradientButtonProps) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl',
    secondary: 'bg-gradient-to-r from-gray-600 via-gray-700 to-gray-600 hover:from-gray-700 hover:via-gray-800 hover:to-gray-700 text-white shadow-lg hover:shadow-xl',
    outline: 'border-2 border-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-border text-transparent bg-clip-text hover:bg-white dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-white transition-all duration-300'
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base',
    lg: 'px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg'
  };

  return (
    <button
      className={cn(
        'rounded-lg font-semibold transition-all duration-300 transform hover:scale-105',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default GradientButton;
