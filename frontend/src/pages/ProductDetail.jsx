import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api.js';
import { CartContext } from '../context/CartContext.jsx';
import { toast } from 'react-toastify';
import { Star, Check, X } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-b from-base-200 to-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <button onClick={() => navigate('/')} className="hover:text-primary transition">Accueil</button>
            <span>/</span>
            <button onClick={() => navigate('/products')} className="hover:text-primary transition">Produits</button>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="card bg-base-100 shadow-xl overflow-hidden">
              <figure className="relative">
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  className="w-full h-96 md:h-[500px] object-cover hover:scale-105 transition-transform duration-300"
                />
                {product.featured && (
                  <div className="absolute top-4 left-4 badge badge-warning text-white flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Produit phare
                  </div>
                )}
              </figure>
            </div>

            {/* Thumbnail gallery placeholder - can be expanded later */}
            <div className="flex space-x-2 overflow-x-auto">
              <div className="flex-shrink-0 w-20 h-20 bg-base-300 rounded-lg cursor-pointer border-2 border-primary">
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{product.name}</h1>
              <p className="text-lg text-gray-600 mb-4">{product.category_name}</p>
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-4xl font-bold text-primary">{product.price}€</span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                  <span className="text-sm text-gray-600 ml-1">(4.8)</span>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-3">
              {product.stock > 0 ? (
                <>
                  <div className="badge badge-success badge-lg flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    En stock
                  </div>
                  <span className="text-sm text-gray-600">{product.stock} disponibles</span>
                </>
              ) : (
                <div className="badge badge-error badge-lg flex items-center gap-1">
                  <X className="w-4 h-4" />
                  Rupture de stock
                </div>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            {product.stock > 0 && (
              <div className="bg-base-100 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-semibold">Quantité</span>
                  <div className="join">
                    <button
                      className="btn join-item btn-outline"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"/>
                      </svg>
                    </button>
                    <div className="btn join-item no-animation cursor-default min-w-[60px]">{quantity}</div>
                    <button
                      className="btn join-item btn-outline"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="btn btn-primary btn-lg w-full hover:scale-105 transition-transform"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3"/>
                  </svg>
                  Ajouter au panier - {(product.price * quantity).toFixed(2)}€
                </button>
              </div>
            )}

            {/* Product Details Tabs */}
            <div className="bg-base-100 rounded-2xl shadow-lg overflow-hidden">
              <div className="tabs tabs-bordered">
                <a className="tab tab-active">Description</a>
                <a className="tab">Détails</a>
                <a className="tab">Avis (3)</a>
              </div>

              <div className="p-6">
                <div className="tab-content">
                  <h3 className="font-semibold mb-3">Description du produit</h3>
                  <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </div>
              </div>
            </div>

            {/* Share and Wishlist */}
            <div className="flex items-center justify-between bg-base-100 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center space-x-4">
                <button className="btn btn-ghost btn-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                  Ajouter aux favoris
                </button>
                <button className="btn btn-ghost btn-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/>
                  </svg>
                  Partager
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Produits similaires</h2>
          <div className="text-center">
            <p className="text-gray-600">Bientôt disponible - Produits de la même catégorie</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProductDetail;
