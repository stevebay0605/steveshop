import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';
import { Star } from 'lucide-react';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product.name} ajouté au panier !`);
  };

  // Prepend backend URL to relative image paths
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:8000/${imagePath}`;
  };

  return (
    <div
      className="card bg-base-100 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <figure className="px-4 pt-4 relative overflow-hidden">
        <Link to={`/product/${product.slug}`}>
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className={`rounded-xl h-48 w-full object-cover transition-transform duration-300 ${isHovered ? 'scale-105' : ''}`}
          />
        </Link>

        {/* Stock badge */}
        {product.stock > 0 ? (
          <div className="absolute top-6 right-6 badge badge-success text-white">
            En stock
          </div>
        ) : (
          <div className="absolute top-6 right-6 badge badge-error text-white">
            Rupture
          </div>
        )}

        {/* Featured badge */}
        {product.featured && (
          <div className="absolute top-6 left-6 badge badge-warning text-white flex items-center gap-1">
            <Star className="w-3 h-3" />
            Phare
          </div>
        )}
      </figure>

      <div className="card-body">
        <h3 className="card-title text-lg">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-primary transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-gray-500 mb-2">{product.category_name}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">{product.price}€</span>
            {product.stock > 0 && (
              <span className="text-xs text-gray-500">{product.stock} disponibles</span>
            )}
          </div>

          {product.stock > 0 ? (
            <button
              onClick={handleAddToCart}
              className={`btn btn-primary btn-sm transition-all duration-200 ${isHovered ? 'scale-105' : ''}`}
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
              </svg>
              Ajouter
            </button>
          ) : (
            <span className="text-red-500 text-sm font-medium">Indisponible</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
