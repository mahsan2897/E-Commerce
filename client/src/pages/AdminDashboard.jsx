import React, { useState, useEffect } from 'react';
import api from '../lib/axios';
import '../styles/AdminDashboard.css';
import { ToastContainer } from '../components/Toast';
import { ConfirmDialog } from '../components/ConfirmDialog';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [productIdToDelete, setProductIdToDelete] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imageUrl: '',
    inStock: true
  });

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  useEffect(() => {
    // Check if user is authenticated and is an admin
    const userInfo = JSON.parse(localStorage.getItem('user'));
    if (!userInfo) {
      setError('Please login to access admin dashboard');
      setLoading(false);
      return;
    }

    if (userInfo.role !== 'admin' && userInfo.role !== 'super-admin') {
      setError('You do not have admin access');
      setLoading(false);
      return;
    }

    setUser(userInfo);
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError(null);
      // Fetch admin products
      const productsResponse = await api.get('/products/getAdminProducts');
      setProducts(productsResponse.data.products || []);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Error fetching products';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/products/addProduct', formData);
      setProducts([...products, response.data.product]);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        imageUrl: '',
        inStock: true
      });
      setShowForm(false);
      addToast('Product added successfully!', 'success');
    } catch (error) {
      console.error('Error adding product:', error);
      const errorMsg = error.response?.data?.message || error.response?.data?.error || error.message || 'Error adding product';
      addToast('Error: ' + errorMsg, 'error');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      inStock: product.inStock
    });
    setShowForm(true);
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const response = await api.patch(`/products/updateProduct/${editingProduct._id}`, formData);
      const updatedProducts = products.map(p => 
        p._id === editingProduct._id ? response.data.product : p
      );
      setProducts(updatedProducts);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        imageUrl: '',
        inStock: true
      });
      setEditingProduct(null);
      setShowForm(false);
      addToast('Product updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating product:', error);
      const errorMsg = error.response?.data?.message || error.response?.data?.error || error.message || 'Error updating product';
      addToast('Error: ' + errorMsg, 'error');
    }
  };

  const handleDeleteProduct = (productId) => {
    setProductIdToDelete(productId);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.delete(`/products/deleteProduct/${productIdToDelete}`);
      setProducts(products.filter(p => p._id !== productIdToDelete));
      addToast('Product deleted successfully!', 'success');
      setIsConfirmOpen(false);
      setProductIdToDelete(null);
    } catch (error) {
      console.error('Error deleting product:', error);
      const errorMsg = error.response?.data?.message || error.response?.data?.error || error.message || 'Error deleting product';
      addToast('Error: ' + errorMsg, 'error');
      setIsConfirmOpen(false);
      setProductIdToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setIsConfirmOpen(false);
    setProductIdToDelete(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      imageUrl: '',
      inStock: true
    });
  };

  if (loading) {
    return <div className="admin-container"><p>Loading...</p></div>;
  }

  if (error) {
    return (
      <div className="admin-container">
        <div style={{ padding: '20px', backgroundColor: '#fee', border: '1px solid #f99', borderRadius: '8px', color: '#c33' }}>
          <h2>Error</h2>
          <p>{error}</p>
          <div style={{ marginTop: '15px' }}>
            <button 
              onClick={fetchAdminData}
              style={{ 
                marginRight: '10px',
                padding: '8px 16px',
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
            <a 
              href="/" 
              style={{ 
                color: '#0066cc', 
                textDecoration: 'underline',
                marginLeft: '10px'
              }}
            >
              Go back to home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        {user && (
          <div className="admin-info">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role?.toUpperCase()}</p>
          </div>
        )}
      </div>

      {user?.role === 'super-admin' && (
        <div className="super-admin-notice">
          <p>You are viewing all products from all admins</p>
        </div>
      )}

      <button className="btn-add" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : '+ Add New Product'}
      </button>

      {showForm && (
        <div className="form-container">
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}>
            <div className="form-group">
              <label>Product Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                minLength="5"
                maxLength="50"
              />
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                minLength="20"
                maxLength="500"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price:</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                />
              </div>

              <div className="form-group">
                <label>Category:</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Image URL:</label>
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group checkbox">
              <label>
                <input
                  type="checkbox"
                  name="inStock"
                  checked={formData.inStock}
                  onChange={handleInputChange}
                />
                In Stock
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
              <button type="button" className="btn-cancel" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="products-section">
        <h2>{user?.role === 'super-admin' ? 'All Products' : 'Your Products'}</h2>
        {products.length === 0 ? (
          <p className="no-products">No products found</p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product._id} className="product-card">
                <img src={product.imageUrl} alt={product.name} className="product-image" />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="description">{product.description.substring(0, 80)}...</p>
                  <p className="category">Category: {product.category}</p>
                  <p className="price">Rs. {product.price?.toLocaleString()}</p>
                  <p className="stock">
                    Stock: <span className={product.inStock ? 'in-stock' : 'out-of-stock'}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </p>
                  {user?.role === 'super-admin' && product.userId && (
                    <p className="added-by">Added by: {product.userId.name}</p>
                  )}
                  <div className="product-actions">
                    <button className="btn-edit" onClick={() => handleEditProduct(product)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDeleteProduct(product._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous={true}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default AdminDashboard;
