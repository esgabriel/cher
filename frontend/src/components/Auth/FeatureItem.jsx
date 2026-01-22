import React from 'react';

const FeatureItem = ({ icon: Icon, title, description }) => {
    return (
        <li className="feature">
      <span className="feature__icon" aria-hidden="true">
        <Icon className="icon" />
      </span>
            <div>
                <div className="feature__title">{title}</div>
                <div className="feature__desc">{description}</div>
            </div>
        </li>
    );
};

export default FeatureItem;
