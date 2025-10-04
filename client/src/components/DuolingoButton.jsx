import React from 'react';

const DuolingoButton = ({ 
  children, 
  variant = 'primary', 
  size = 'default',
  onClick,
  className = '',
  ...props 
}) => {
  const baseClasses = "font-bold uppercase tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0.5";
  
  const variants = {
    primary: "bg-white text-primary hover:bg-gray-50 border-b-4 border-gray-200 active:border-b-2",
    secondary: "bg-secondary hover:bg-secondary/90 text-white border-b-4 border-secondary/80 active:border-b-2",
    tertiary: "bg-blue-600 hover:bg-blue-700 text-white border-b-4 border-blue-800 active:border-b-2",
    accent: "bg-accent hover:bg-accent/90 text-white border-b-4 border-accent/80 active:border-b-2",
    danger: "bg-red-600 hover:bg-red-700 text-white border-b-4 border-red-800 active:border-b-2"
  };

  const sizes = {
    small: "px-6 py-3 rounded-xl text-xs min-w-[150px]",
    default: "px-8 py-4 rounded-2xl text-sm min-w-[200px]",
    large: "px-10 py-5 rounded-2xl text-base min-w-[240px]"
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default DuolingoButton;