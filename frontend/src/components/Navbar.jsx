import React, { useContext, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';
import { SiteContext } from '../context/SiteContext.jsx';
import { AuthContext } from '../context/AuthContext.jsx';

function Navbar() {
  const { getItemCount } = useContext(CartContext);
  const { settings } = useContext(SiteContext);
  const { user, isAuthenticated , logout } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');

  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.mobile-menu-container')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Prepend backend URL to relative image paths
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:8000/${imagePath}`;
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="bg-base-100 shadow-lg sticky top-0 z-50 border-b border-base-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-3 group">
              {settings?.logo && (
                <img
                  src={getImageUrl(settings.logo)}
                  alt={settings.site_name}
                  className="h-10 w-auto transition-transform group-hover:scale-105"
                  onError={(e) => e.target.style.display = 'none'}
                />
              )}
              <span className="text-2xl font-bold text-primary group-hover:text-primary-focus transition-colors">
                {settings?.site_name || 'SteveShop'}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive('/')
                    ? 'bg-primary text-primary-content shadow-md'
                    : 'text-base-content hover:bg-base-200 hover:text-primary'
                }`}
              >
                Accueil
              </Link>
              <Link
                to="/products"
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive('/products')
                    ? 'bg-primary text-primary-content shadow-md'
                    : 'text-base-content hover:bg-base-200 hover:text-primary'
                }`}
              >
                Produits
              </Link>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Cart Icon */}
              <Link
                to="/cart"
                className="relative p-2 rounded-lg hover:bg-base-200 transition-colors group"
                aria-label="Panier"
              >
                <svg className="h-6 w-6 text-base-content group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
                </svg>
                {getItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs font-bold min-w-[20px] h-5 flex items-center justify-center px-1 animate-pulse">
                    {getItemCount()}
                  </span>
                )}
              </Link>
              {/* User Authentication Links */}
              

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-base-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <div className="w-6 h-6 relative">
                  <span className={`absolute block w-6 h-0.5 bg-base-content transition-all duration-300 ${
                    isMenuOpen ? 'rotate-45 top-3' : 'top-1'
                  }`}></span>
                  <span className={`absolute block w-6 h-0.5 bg-base-content transition-all duration-300 top-3 ${
                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}></span>
                  <span className={`absolute block w-6 h-0.5 bg-base-content transition-all duration-300 ${
                    isMenuOpen ? '-rotate-45 top-3' : 'top-5'
                  }`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
        {isAuthenticated ? (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center">
                  <span className="text-lg">{user?.first_name?.[0] || user?.username?.[0]}</span>
                </div>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                <li className="menu-title">
                  <span>{user?.first_name} {user?.last_name}</span>
                </li>
                <li><Link to="/profile">Mon Profil</Link></li>
                <li><Link to="/my-orders">Mes Commandes</Link></li>
                <li><a onClick={handleLogout}>Déconnexion</a></li>
              </ul>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Connexion</Link>
              <Link to="/register" className="btn btn-primary">Inscription</Link>
            </>
          )}
                
        {/* Mobile Menu */}
        <div className={`lg:hidden mobile-menu-container transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-base-100 border-t border-base-200 px-4 py-2">
            <Link
              to="/"
              className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                isActive('/')
                  ? 'bg-primary text-primary-content'
                  : 'text-base-content hover:bg-base-200 hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/products"
              className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                isActive('/products')
                  ? 'bg-primary text-primary-content'
                  : 'text-base-content hover:bg-base-200 hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Produits
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;