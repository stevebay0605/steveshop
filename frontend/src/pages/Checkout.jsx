import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';
import { createOrder } from '../services/api.js';
import './Checkout.css';

function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart, getTotal } = useContext(CartContext);
  
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    phone: '',
    address: '',
    postal_code: '',
    city: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      setError('Votre panier est vide');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    const orderData = {
      ...formData,
      items: cart.map(item => ({
        product_id: item.id,
        quantity: item.quantity
      }))
    };
    
    try {
      const response = await createOrder(orderData);
      console.log('Commande créée:', response.data);
      clearCart();
      navigate(`/order-confirmation/${response.data.order_number}`);
    } catch (err) {
      console.error('Erreur:', err);
      setError(err.response?.data?.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Votre panier est vide</h2>
        <button onClick={() => navigate('/products')}>
          Continuer vos achats
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Finaliser la commande</h1>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <div className="checkout-grid">
          <form onSubmit={handleSubmit} className="checkout-form">
            <h2>Informations de livraison</h2>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="first_name">Prénom *</label>
                <input
                  type="text"
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="last_name">Nom *</label>
                <input
                  type="text"
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Téléphone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Adresse *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="postal_code">Code postal *</label>
                <input
                  type="text"
                  id="postal_code"
                  name="postal_code"
                  value={formData.postal_code}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">Ville *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? 'Traitement en cours...' : 'Valider la commande'}
            </button>
          </form>

          <div className="order-summary">
            <h2>Récapitulatif</h2>
            
            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{(item.price * item.quantity).toFixed(2)}€</span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-line">
                <span>Sous-total :</span>
                <span>{getTotal().toFixed(2)}€</span>
              </div>
              <div className="summary-line">
                <span>Livraison :</span>
                <span>Calculée par le serveur</span>
              </div>
              <div className="summary-total">
                <span>Total estimé :</span>
                <span>{getTotal().toFixed(2)}€</span>
              </div>
            </div>

            <p className="summary-note">
              ⚠️ Le montant final sera calculé et confirmé après validation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;