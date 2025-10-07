import { useParams, Link } from 'react-router-dom';
import './OrderConfirmation.css';

function OrderConfirmation() {
  const { orderNumber } = useParams();

  return (
    <div className="order-confirmation">
      <div className="container">
        <div className="confirmation-card">
          <div className="success-icon">✓</div>
          
          <h1>Commande confirmée !</h1>
          <p className="order-number">
            Numéro de commande : <strong>{orderNumber}</strong>
          </p>

          <div className="confirmation-message">
            <p>Merci pour votre commande !</p>
            <p>Vous allez recevoir un email de confirmation à l'adresse indiquée.</p>
          </div>

          <div className="confirmation-actions">
            <Link to="/" className="btn btn-primary">
              Retour à l'accueil
            </Link>
            <Link to="/products" className="btn btn-secondary">
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;