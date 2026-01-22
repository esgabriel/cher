import React from 'react';

const PageActions = ({ children, className = '' }) => {
  return (
    <div className={`extraction-hero__actions ${className}`} role="toolbar">
      {children}
    </div>
  );
};

export default PageActions;