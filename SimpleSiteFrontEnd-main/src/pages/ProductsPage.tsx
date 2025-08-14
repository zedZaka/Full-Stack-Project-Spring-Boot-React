import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface ProductsPageProps {
  user: User | null;
  onLogout: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleLogout = () => {
    onLogout();
    navigate('/', { replace: true });
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  const totalValue = user.products.reduce((sum, product) => 
    sum + (product.price * product.quantity), 0
  );

  return (
    <div className="products-container">
      <header className="products-header">
        <div className="header-content">
          <div>
            <h1>Products Dashboard</h1>
            <p>Welcome back, {user.name}!</p>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      <main className="products-main">
        <div className="user-info">
          <h2>Account Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Name:</span>
              <span className="info-value">{user.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">User ID:</span>
              <span className="info-value">#{user.id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Total Products:</span>
              <span className="info-value">{user.products.length}</span>
            </div>
          </div>
        </div>

        <div className="products-section">
          <div className="section-header">
            <h2>Your Products</h2>
            <div className="total-value">
              Total Value: <span>${totalValue.toFixed(2)}</span>
            </div>
          </div>
          
          {user.products.length === 0 ? (
            <div className="empty-products">
              <p>No products found.</p>
            </div>
          ) : (
            <div className="products-grid">
              {user.products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-header">
                    <h3>{product.name}</h3>
                    <span className="product-id">#{product.id}</span>
                  </div>
                  <div className="product-details">
                    <div className="product-price">
                      <span className="label">Price:</span>
                      <span className="value">${product.price.toFixed(2)}</span>
                    </div>
                    <div className="product-quantity">
                      <span className="label">Quantity:</span>
                      <span className="value">{product.quantity}</span>
                    </div>
                    <div className="product-total">
                      <span className="label">Total:</span>
                      <span className="value total-amount">
                        ${(product.price * product.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};