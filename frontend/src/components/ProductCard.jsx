import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product, 1);
    alert(`${product.name} ajouté au panier !`);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.slug}`}>
        <img 
          src={product.image || '/placeholder.jpg'} 
          alt={product.name} 
        />
      </Link>

      <div className="product-info">
        <h3>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        
        <p className="category">{product.category_name}</p>
        
        <div className="product-footer">
          <span className="price">{product.price}€</span>
          
          {product.stock > 0 ? (
            <button 
              onClick={handleAddToCart}
              className="btn-add-cart"
            >
              Ajouter au panier
            </button>
          ) : (
            <span className="out-of-stock">Rupture de stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;