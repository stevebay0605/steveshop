import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Votre panier est vide</h2>
        <Link to="/products" className="btn btn-primary">
          Découvrir nos produits
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Mon Panier</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image || '/placeholder.jpg'} alt={item.name} />
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">{item.price}€</p>
                </div>

                <div className="item-quantity">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="item-subtotal">
                  {(item.price * item.quantity).toFixed(2)}€
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="btn-remove"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Récapitulatif</h2>
            <div className="summary-line">
              <span>Sous-total :</span>
              <span>{getTotal().toFixed(2)}€</span>
            </div>
            <div className="summary-line">
              <span>Livraison :</span>
              <span>Calculée à l'étape suivante</span>
            </div>
            <div className="summary-total">
              <span>Total estimé :</span>
              <span>{getTotal().toFixed(2)}€</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="btn btn-primary btn-block"
            >
              Procéder au paiement
            </button>

            <Link to="/products" className="continue-shopping">
              ← Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;