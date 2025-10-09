import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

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
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
      <figure className="px-4 pt-4">
        <Link to={`/product/${product.slug}`}>
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="rounded-xl h-48 w-full object-cover"
          />
        </Link>
      </figure>

      <div className="card-body">
        <h3 className="card-title">
          <Link to={`/product/${product.slug}`} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-gray-500">{product.category_name}</p>

        <div className="card-actions justify-between items-center mt-4">
          <span className="text-lg font-bold text-primary">{product.price}€</span>

          {product.stock > 0 ? (
            <button
              onClick={handleAddToCart}
              className="btn btn-primary btn-sm"
            >
              Ajouter au panier
            </button>
          ) : (
            <span className="text-red-500 text-sm">Rupture de stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
