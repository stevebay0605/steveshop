import { useParams, Link } from 'react-router-dom';

function OrderConfirmation() {
  const { orderNumber } = useParams();

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <div className="alert alert-success mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Commande confirmée !</span>
          </div>

          <h1 className="text-5xl font-bold mb-4">Merci pour votre commande !</h1>

          <div className="bg-base-100 rounded-lg p-6 mb-6 shadow-lg">
            <p className="text-lg mb-2">Numéro de commande :</p>
            <p className="text-2xl font-bold text-primary">{orderNumber}</p>
          </div>

          <p className="mb-6">
            Vous allez recevoir un email de confirmation à l'adresse indiquée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/" className="btn btn-primary">
              Retour à l'accueil
            </Link>
            <Link to="/products" className="btn btn-outline">
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
