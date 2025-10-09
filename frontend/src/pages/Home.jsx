import React, { useState, useEffect } from 'react';
import { getHomepageContent } from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';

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
    <div className="flex justify-center items-center min-h-screen">
      <span className="loading loading-spinner loading-lg"></span>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Bannières */}
      {content?.banners && content.banners.length > 0 && (
        <div className="carousel w-full">
          {content.banners.map((banner, index) => (
            <div key={banner.id} id={`slide${index}`} className="carousel-item relative w-full">
              <img src={getImageUrl(banner.image)} alt={banner.title} className="w-full h-96 object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-5xl font-bold mb-4">{banner.title}</h1>
                  {banner.subtitle && <p className="text-xl mb-6">{banner.subtitle}</p>}
                  {banner.button_text && (
                    <a href={banner.button_link} className="btn btn-primary btn-lg">
                      {banner.button_text}
                    </a>
                  )}
                </div>
              </div>
              <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                <a href={`#slide${index === 0 ? content.banners.length - 1 : index - 1}`} className="btn btn-circle">❮</a>
                <a href={`#slide${index === content.banners.length - 1 ? 0 : index + 1}`} className="btn btn-circle">❯</a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Produits mis en avant */}
      {content?.featured_products && content.featured_products.length > 0 && (
        <section className="py-16 bg-base-200">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Nos Produits Phares</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {content.featured_products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
export default Home;

