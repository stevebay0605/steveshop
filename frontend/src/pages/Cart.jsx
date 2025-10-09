import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { CheckCircle, Lock, RotateCcw } from 'lucide-react';

const getImageUrl = (imagePath) => {
  if (!imagePath) return '/placeholder.jpg';
  if (imagePath.startsWith('http')) return imagePath;
  return `http://localhost:8000${imagePath}`;
};

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="mb-8">
            <svg className="w-32 h-32 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3"/>
            </svg>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-700 mb-4">Votre panier est vide</h1>
            <p className="text-lg text-gray-600">Ajoutez des produits à votre panier pour commencer vos achats.</p>
          </div>
          <div className="space-y-4">
            <Link to="/products" className="btn btn-primary btn-lg hover:scale-105 transition-transform">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              Découvrir nos produits
            </Link>
            <Link to="/" className="btn btn-outline btn-lg">
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-200 to-base-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Mon Panier</h1>
          <p className="text-lg text-gray-600">{cart.length} article{cart.length > 1 ? 's' : ''} dans votre panier</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-base-100 rounded-2xl shadow-xl overflow-hidden">
              <div className="p-6 border-b border-base-200">
                <h2 className="text-2xl font-bold">Articles dans votre panier</h2>
              </div>

              <div className="divide-y divide-base-200">
                {cart.map((item) => (
                  <div key={item.id} className="p-6 hover:bg-base-50 transition-colors">
                    <div className="flex items-center gap-6">
                      {/* Product Image */}
                      <div className="relative">
                        <img
                          src={getImageUrl(item.image)}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-xl shadow-md"
                        />
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {item.quantity}
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">{item.name}</h3>
                        <p className="text-primary font-bold text-lg">{item.price}€ <span className="text-sm text-gray-500">l'unité</span></p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="join">
                          <button
                            className="btn btn-sm join-item btn-outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"/>
                            </svg>
                          </button>
                          <div className="btn btn-sm join-item no-animation cursor-default min-w-[50px]">{item.quantity}</div>
                          <button
                            className="btn btn-sm join-item btn-outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/>
                            </svg>
                          </button>
                        </div>

                        {/* Subtotal */}
                        <div className="text-right min-w-[100px]">
                          <p className="text-xl font-bold text-primary">{(item.price * item.quantity).toFixed(2)}€</p>
                        </div>

                        {/* Remove Button */}
                        <button
                          className="btn btn-ghost btn-sm text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors"
                          onClick={() => removeFromCart(item.id)}
                          title="Retirer du panier"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="text-center">
              <Link to="/products" className="btn btn-outline btn-lg hover:scale-105 transition-transform">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                </svg>
                Continuer mes achats
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-base-100 rounded-2xl shadow-xl p-6 sticky top-4">
              <h2 className="text-2xl font-bold mb-6">Récapitulatif de la commande</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Sous-total ({cart.length} article{cart.length > 1 ? 's' : ''})</span>
                  <span className="font-semibold">{getTotal().toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Livraison</span>
                  <span className="text-sm text-gray-500">Calculée à l'étape suivante</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">TVA</span>
                  <span className="text-sm text-gray-500">Incluse</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total estimé</span>
                  <span className="text-primary">{getTotal().toFixed(2)}€</span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => navigate('/checkout')}
                  className="btn btn-primary btn-lg w-full hover:scale-105 transition-transform"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Procéder au paiement
                </button>

                <div className="text-center text-sm text-gray-500 space-y-1">
                  <p className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Livraison gratuite dès 50€
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Lock className="w-4 h-4 text-blue-500" />
                    Paiement sécurisé
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <RotateCcw className="w-4 h-4 text-orange-500" />
                    Retours sous 30 jours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
