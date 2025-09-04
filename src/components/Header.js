import React from 'react';
import { Link } from 'react-router-dom';
 
const Navbar = () => {
  const navbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#3498db',
    padding: '10px 20px',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.2)',
  };
 
  const logoStyle = {
    fontSize: '24px',
    color: 'white',
    textDecoration: 'none',
  };
 
  const linksContainerStyle = {
    display: 'flex',
    gap: '15px',
  };
 
  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    padding: '10px 15px',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
  };
 
  const linkHoverStyle = {
    backgroundColor: '#2980b9',
  };
 
  return (
    <nav style={navbarStyle}>
      <Link to="/" style={logoStyle}>Campus Connect</Link>
      <div style={linksContainerStyle}>
        <Link to="/home" style={linkStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = linkHoverStyle.backgroundColor}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
          Home
        </Link>
        <Link to="/clubs" style={linkStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = linkHoverStyle.backgroundColor}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
          Clubs
        </Link>
        <Link to="/purchased" style={linkStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = linkHoverStyle.backgroundColor}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
          Events
        </Link>
        <Link to="/profile" style={linkStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = linkHoverStyle.backgroundColor}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
          Profile
        </Link>
       
      </div>
    </nav>
  );
};
 
export default Navbar;