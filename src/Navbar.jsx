import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        Veridia.io
      </div>
      <div className="navbar-auth">
        <button className="btn-secondary btn-login">Login</button>
        <button className="btn-primary btn-signup">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;