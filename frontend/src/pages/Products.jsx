import React, { useState, useEffect, useCallback } from 'react';
import { getProducts, getCategories } from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';
import { X } from 'lucide-react';

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data.results || response.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (search) params.search = search;

      const response = await getProducts(params);
      setProducts(response.data.results || response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors du chargement des produits');
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, search]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, search, loadProducts]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-200 to-base-100">
      {/* Header Section */}
      <section className="bg-base-100 py-16 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Nos Produits</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez notre collection complète de produits de qualité supérieure
            </p>
          </div>

          {/* Filtres */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-base-100 rounded-2xl shadow-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Rechercher</span>
                  </label>
                  <input
                    type="search"
                    placeholder="Nom du produit..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input input-bordered input-lg"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Catégorie</span>
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="select select-bordered select-lg"
                  >
                    <option value="">Toutes les catégories</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Active filters display */}
              {(search || selectedCategory) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {search && (
                    <div className="badge badge-primary gap-2">
                      Recherche: {search}
                      <button
                        onClick={() => setSearch('')}
                        className="btn btn-xs btn-circle btn-ghost"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                  {selectedCategory && (
                    <div className="badge badge-secondary gap-2">
                      Catégorie: {categories.find(c => c.slug === selectedCategory)?.name}
                      <button
                        onClick={() => setSelectedCategory('')}
                        className="btn btn-xs btn-circle btn-ghost"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Results count */}
          {!loading && !error && (
            <div className="mb-8 text-center">
              <p className="text-lg text-gray-600">
                {products.length} produit{products.length !== 1 ? 's' : ''} trouvé{products.length !== 1 ? 's' : ''}
              </p>
            </div>
          )}

          {/* Liste des produits */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <span className="loading loading-spinner loading-lg text-primary"></span>
              <p className="mt-4 text-lg text-gray-600">Chargement des produits...</p>
            </div>
          ) : error ? (
            <div className="alert alert-error max-w-md mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="max-w-md mx-auto">
                <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-5.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 003.586 13H3" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-600 mb-2">Aucun produit trouvé</h3>
                <p className="text-gray-500 mb-6">
                  Essayez de modifier vos critères de recherche ou consultez toutes nos catégories.
                </p>
                <button
                  onClick={() => {
                    setSearch('');
                    setSelectedCategory('');
                  }}
                  className="btn btn-primary"
                >
                  Voir tous les produits
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Products;
