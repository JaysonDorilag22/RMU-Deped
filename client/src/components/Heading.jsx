import React from 'react';

const Heading = ({
  subtitle,
  title,
  description,
  subtitleColor = "text-[#027b40]",
  titleColor = "text-[#027b40]", 
  descriptionColor = "text-[#027b40]/70",
  alignment = "center",
  maxWidth = "max-w-2xl",
  className = ""
}) => {
  const alignmentClasses = {
    center: "text-center",
    left: "text-left", 
    right: "text-right"
  };

  return (
    <div className={`${alignmentClasses[alignment]} mb-5 ${className}`}>
      {subtitle && (
        <h3 className={`text-base md:text-lg font-bold ${subtitleColor} mb-2`}>
          {subtitle}
        </h3>
      )}
      
      <h1 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold ${titleColor} mb-6`}>
        {title}
      </h1>
      
      {description && (
        <p className={`${descriptionColor} text-sm md:text-base ${maxWidth} mx-auto`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default Heading;