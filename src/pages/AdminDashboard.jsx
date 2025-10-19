import React, { useState, useEffect } from 'react';
import { Button, Spinner, Alert } from 'react-bootstrap';
import ProductTable from '../components/ProductTable';
import ProductForm from '../components/ProductForm';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/api';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await getProducts();
      const productData = response.data.data.map(item => ({ id: item.id, ...item.attributes }));
      setProducts(productData);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleAdd = () => {
    setSelectedProduct(null);
    setShowModal(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  const handleSave = async (productData) => {
    if (selectedProduct) {
      // Update
      await updateProduct(selectedProduct.id, productData);
    } else {
      // Add
      await addProduct(productData);
    }
    loadProducts();
    setShowModal(false);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Admin Dashboard</h1>
        <Button variant="primary" onClick={handleAdd}>Add New Product</Button>
      </div>

      {loading && <div className="text-center"><Spinner animation="border" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      
      {!loading && !error && (
        <ProductTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      <ProductForm 
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleSave}
        product={selectedProduct}
      />
    </div>
  );
}

export default AdminDashboard;
