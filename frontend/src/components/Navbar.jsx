import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { SiteContext } from '../context/SiteContext';
import './Navbar.css';

function Navbar() {
  const { getItemCount } = useContext(CartContext);
  const { settings } = useContext(SiteContext);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">
          {settings?.logo ? (
            <img src={settings.logo} alt={settings.site_name} />
          ) : (
            <h1>{settings?.site_name || 'SteveShop'}</h1>
          )}
        </Link>

        <ul className="nav-links">
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/products">Produits</Link></li>
        </ul>

        <Link to="/cart" className="cart-link">
          🛒 Panier ({getItemCount()})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;