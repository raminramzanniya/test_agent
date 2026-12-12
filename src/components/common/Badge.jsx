import PropType from 'prop-types';
import React from 'react';
// test
// test
// test
const Badge = ({ count, children }) => (
  <div className="badge">
    {children}
    {count >= 1 && <span className="badge-count">{count}</span>}
  </div>
);
console.log("first")
Badge.propTypes = {
  count: PropType.number.isRequired,
  children: PropType.oneOfType([
    PropType.arrayOf(PropType.node),
    PropType.node
  ]).isRequired
};

export default Badge;
