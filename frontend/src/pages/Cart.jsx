import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Votre panier est vide</h1>
            <p className="py-6">Ajoutez des produits à votre panier pour commencer vos achats.</p>
            <Link to="/products" className="btn btn-primary">
              Découvrir nos produits
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Mon Panier</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-base-100 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-6">Articles dans votre panier</h2>
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-4 p-4 border border-base-300 rounded-lg">
                    <img src={item.image || '/placeholder.jpg'} alt={item.name} className="w-20 h-20 object-cover rounded" />

                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-primary font-medium">{item.price}€</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="px-3 py-1 bg-base-200 rounded">{item.quantity}</span>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold">{(item.price * item.quantity).toFixed(2)}€</p>
                    </div>

                    <button
                      className="btn btn-sm btn-ghost text-red-500"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-base-100 rounded-lg shadow-lg p-6 sticky top-4">
              <h2 className="text-2xl font-semibold mb-6">Récapitulatif</h2>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Sous-total :</span>
                  <span>{getTotal().toFixed(2)}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison :</span>
                  <span className="text-sm text-gray-500">Calculée à l'étape suivante</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total estimé :</span>
                  <span>{getTotal().toFixed(2)}€</span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <button
                  onClick={() => navigate('/checkout')}
                  className="btn btn-primary btn-block"
                >
                  Procéder au paiement
                </button>

                <Link to="/products" className="btn btn-outline btn-block">
                  Continuer mes achats
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
