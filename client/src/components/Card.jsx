import React from 'react';

const Card = ({
  image,
  title,
  description,
  aspectRatio = "aspect-[3/2]",
  titleColor = "text-primary",
  descriptionColor = "text-gray-600",
  className = "",
  imageClassName = "",
  contentClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  onImageHover = true,
  onCardHover = true,
  children
}) => {
  return (
    <div 
      className={`bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden ${
        onCardHover ? 'hover:shadow-md transition-shadow duration-300' : ''
      } ${className}`}
    >
      {image && (
        <div className={`${aspectRatio} overflow-hidden ${imageClassName}`}>
          <img 
            src={image}
            alt={title || 'Card image'}
            className={`w-full h-full object-cover ${
              onImageHover ? 'hover:scale-105 transition-transform duration-300' : ''
            }`}
          />
        </div>
      )}
      
      <div className={`p-6 ${contentClassName}`}>
        {title && (
          <h3 className={`text-xl font-bold ${titleColor} mb-4 ${titleClassName}`}>
            {title}
          </h3>
        )}
        
        {description && (
          <p className={`${descriptionColor} text-sm leading-relaxed ${descriptionClassName}`}>
            {description}
          </p>
        )}
        
        {children}
      </div>
    </div>
  );
};

export default Card;