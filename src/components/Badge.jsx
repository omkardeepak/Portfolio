import React from 'react';

const Badge = ({ icon, text, color, style }) => (
  <div className="badge" style={style}>
    {icon && <span className="badge-icon" style={{ color: color }}>{icon}</span>}
    <span className="badge-text">{text}</span>
  </div>
);

export default Badge;
