import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { productService, categoryService } from '../services/api';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsResponse, categoriesResponse] = await Promise.all([
        productService.getAll(),
        categoryService.getAll()
      ]);
      
      setProducts(productsResponse.data.products);
      setCategories(categoriesResponse.data.categories);
    } catch (error) {
      setError('Erro ao carregar produtos');
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container">
      <div className="hero-section" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
          Bem-vindo à nossa Loja!
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          Descubra produtos incríveis com os melhores preços
        </p>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Categorias</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {categories.map(category => (
            <div 
              key={category.id}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '25px',
                fontWeight: 'bold'
              }}
            >
              {category.nome} ({category.total_produtos})
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Todos os Produtos</h2>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {products.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>Nenhum produto encontrado</h3>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;