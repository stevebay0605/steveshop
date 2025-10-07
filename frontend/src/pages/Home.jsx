import React, { useState, useEffect } from 'react';
import { getHomepageContent } from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';
import './Home.css';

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

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="home">
      {/* Bannières */}
      {content?.banners && content.banners.length > 0 && (
        <section className="hero">
          {content.banners.map(banner => (
            <div key={banner.id} className="banner">
              <img src={banner.image} alt={banner.title} />
              <div className="banner-content">
                <h1>{banner.title}</h1>
                {banner.subtitle && <p>{banner.subtitle}</p>}
                {banner.button_text && (
                  <a href={banner.button_link} className="btn">
                    {banner.button_text}
                  </a>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Produits mis en avant */}
      {content?.featured_products && content.featured_products.length > 0 && (
        <section className="featured-products">
          <div className="container">
            <h2>Nos Produits Phares</h2>
            <div className="product-grid">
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