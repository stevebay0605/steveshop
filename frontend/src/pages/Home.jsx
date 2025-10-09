import React, { useState, useEffect } from 'react';
import { getHomepageContent } from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function Home() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await getHomepageContent();
        setContent(response.data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  // Prepend backend URL to relative image paths
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:8000/${imagePath}`;
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-base-200 to-base-100">
      <div className="text-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="mt-4 text-lg text-gray-600">Chargement en cours...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero min-h-screen bg-gradient-to-r from-primary to-secondary text-primary-content relative overflow-hidden">
        <div className="hero-content text-center relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
              Bienvenue sur SteveShop
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Découvrez notre sélection exclusive de produits de qualité
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#featured" className="btn btn-neutral btn-lg hover:scale-105 transition-transform">
                Découvrir nos produits
              </a>
              <a href="/products" className="btn btn-outline btn-lg hover:scale-105 transition-transform">
                Voir tout le catalogue
              </a>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-28 h-28 bg-white rounded-full"></div>
        </div>
      </section>

      {/* Bannières */}
      {content?.banners && content.banners.length > 0 && (
        <section className="py-16 bg-base-100">
          <div className="container mx-auto px-4">
            <div className="carousel w-full rounded-box shadow-2xl">
              {content.banners.map((banner, index) => (
                <div key={banner.id} id={`slide${index}`} className="carousel-item relative w-full">
                  <img src={getImageUrl(banner.image)} alt={banner.title} className="w-full h-80 md:h-96 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center">
                    <div className="text-center text-white max-w-2xl px-4">
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">{banner.title}</h2>
                      {banner.subtitle && <p className="text-lg md:text-xl mb-6 opacity-90">{banner.subtitle}</p>}
                      {banner.button_text && (
                        <a href={banner.button_link} className="btn btn-primary btn-lg hover:scale-105 transition-transform">
                          {banner.button_text}
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href={`#slide${index === 0 ? content.banners.length - 1 : index - 1}`} className="btn btn-circle btn-neutral">
                      <ChevronLeft className="w-5 h-5" />
                    </a>
                    <a href={`#slide${index === content.banners.length - 1 ? 0 : index + 1}`} className="btn btn-circle btn-neutral">
                      <ChevronRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Produits mis en avant */}
      {content?.featured_products && content.featured_products.length > 0 && (
        <section id="featured" className="py-20 bg-gradient-to-b from-base-200 to-base-100 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-20 h-20 bg-primary rounded-full animate-pulse"></div>
            <div className="absolute top-32 right-20 w-16 h-16 bg-secondary rounded-full animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-accent rounded-full animate-pulse delay-500"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">
                Nos Produits Phares
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-fade-in-up delay-200">
                Découvrez notre sélection exclusive de produits tendances et de qualité supérieure
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {content.featured_products.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            <div className="text-center mt-12 animate-fade-in-up delay-500">
              <a
                href="/products"
                className="btn btn-primary btn-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                  Voir tous les produits
                </span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action Section */}
      <section className="py-20 bg-primary text-primary-content">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Prêt à faire vos achats ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Livraison rapide et service client exceptionnel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products" className="btn btn-neutral btn-lg hover:scale-105 transition-transform">
              Commencer les achats
            </a>
            <a href="/cart" className="btn btn-outline btn-lg hover:scale-105 transition-transform">
              Voir mon panier
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Home;

