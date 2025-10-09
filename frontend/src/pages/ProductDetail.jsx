import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api.js';
import { CartContext } from '../context/CartContext.jsx';
import { toast } from 'react-toastify';

function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await getProduct(slug);
        setProduct(response.data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity} x ${product.name} ajouté au panier !`);
  };

  // Prepend backend URL to relative image paths
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:8000/${imagePath}`;
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <span className="loading loading-spinner loading-lg"></span>
    </div>
  );

  if (!product) return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Produit non trouvé</h1>
          <p className="py-6">Le produit que vous recherchez n'existe pas.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Retour à l'accueil</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4">
        <button onClick={() => navigate(-1)} className="btn btn-ghost mb-6">
          ← Retour
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card bg-base-100 shadow-xl">
            <figure className="px-4 pt-4">
              <img src={getImageUrl(product.image)} alt={product.name} className="rounded-xl w-full h-96 object-cover" />
            </figure>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h1 className="card-title text-3xl">{product.name}</h1>
              <p className="text-sm text-gray-500">{product.category_name}</p>
              <p className="text-2xl font-bold text-primary">{product.price}€</p>

              <div className="divider"></div>

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p>{product.description}</p>
              </div>

              <div className="divider"></div>

              <div className="flex items-center gap-2">
                {product.stock > 0 ? (
                  <div className="badge badge-success">En stock ({product.stock} disponibles)</div>
                ) : (
                  <div className="badge badge-error">Rupture de stock</div>
                )}
              </div>

              {product.stock > 0 && (
                <div className="card-actions justify-end mt-6">
                  <div className="join">
                    <button
                      className="btn join-item"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <div className="btn join-item no-animation cursor-default">{quantity}</div>
                    <button
                      className="btn join-item"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="btn btn-primary"
                  >
                    Ajouter au panier
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
