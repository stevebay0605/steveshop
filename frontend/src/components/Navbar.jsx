import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { SiteContext } from '../context/SiteContext';

function Navbar() {
  const { getItemCount } = useContext(CartContext);
  const { settings } = useContext(SiteContext);

  // Prepend backend URL to relative image paths
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:8000/${imagePath}`;
  };

  return (
    <nav className="navbar bg-base-100 shadow-lg sticky top-0 z-50 ">
      <div className="container mx-auto px-4">
        <div className="navbar-start">
          <Link to="/" className="btn btn-ghost normal-case text-xl flex items-center gap-2">
            {settings?.logo && (
              <img
                src={getImageUrl(settings.logo)}
                alt={settings.site_name}
                className="h-8 w-auto"
                onError={(e) => e.target.style.display = 'none'}
              />
            )}
            <span>{settings?.site_name || 'SteveShop'}</span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/products">Produits</Link></li>
          </ul>
        </div>

        <div className="navbar-end">
          <Link to="/cart" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
              </svg>
              {getItemCount() > 0 && (
                <span className="badge badge-sm indicator-item">{getItemCount()}</span>
              )}
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;