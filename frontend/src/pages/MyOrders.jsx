import React, { useState, useEffect } from 'react';
import { getUserOrders } from '../services/api.js';
import { Link } from 'react-router-dom';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await getUserOrders();
        setOrders(response.data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: 'badge-warning',
      PAID: 'badge-success',
      PROCESSING: 'badge-info',
      SHIPPED: 'badge-info',
      DELIVERED: 'badge-success',
      CANCELLED: 'badge-error',
    };
    return badges[status] || 'badge-ghost';
  };

  const getStatusText = (status) => {
    const texts = {
      PENDING: 'En attente',
      PAID: 'Payée',
      PROCESSING: 'En traitement',
      SHIPPED: 'Expédiée',
      DELIVERED: 'Livrée',
      CANCELLED: 'Annulée',
    };
    return texts[status] || status;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Aucune commande</h1>
            <p className="py-6">Vous n'avez pas encore passé de commande.</p>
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
        <h1 className="text-4xl font-bold mb-8">Mes Commandes</h1>

        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="card-title">Commande #{order.order_number}</h2>
                    <p className="text-sm text-gray-500">
                      {new Date(order.created).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className={`badge ${getStatusBadge(order.status)} badge-lg`}>
                    {getStatusText(order.status)}
                  </div>
                </div>

                <div className="divider"></div>

                <div className="space-y-2">
                  <h3 className="font-semibold">Articles :</h3>
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.product_name} x{item.quantity}</span>
                      <span>{item.subtotal}€</span>
                    </div>
                  ))}
                </div>

                <div className="divider"></div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Sous-total :</span>
                    <span>{(parseFloat(order.total_amount) - parseFloat(order.shipping_cost)).toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison :</span>
                    <span>{order.shipping_cost}€</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total :</span>
                    <span>{order.total_amount}€</span>
                  </div>
                </div>

                <div className="card-actions justify-end mt-4">
                  <button className="btn btn-sm btn-outline">Voir les détails</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyOrders;