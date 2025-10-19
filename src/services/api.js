import axios from 'axios';
import { mockProducts } from './mockData';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:1337/api';
const USE_MOCK_DATA = false; // Switch to false to use a real API

// Helper to simulate API delay
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const api = axios.create({
  baseURL: API_URL,
});

export const getProducts = async () => {
  if (USE_MOCK_DATA) {
    await sleep(500);
    console.log('Using mock data for getProducts');
    // Make a copy to prevent direct mutation
    const productsCopy = JSON.parse(JSON.stringify(mockProducts));
    return { data: { data: productsCopy.map(p => ({ id: p.id, attributes: p })) } };
  }
  try {
    const response = await api.get('/products?populate=*');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return { data: { data: [] } };
  }
};

export const getProductById = async (id) => {
    if (USE_MOCK_DATA) {
        await sleep(500);
        const product = mockProducts.find(p => p.id.toString() === id);
        if (product) {
            const productCopy = JSON.parse(JSON.stringify(product));
            return { data: { data: { id: productCopy.id, attributes: productCopy } } };
        }
        return null;
    }
    try {
        const response = await api.get(`/products/${id}?populate=*`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching product with id ${id}:`, error);
        return null;
    }
};

export const addProduct = async (productData) => {
    if (USE_MOCK_DATA) {
        await sleep(500);
        const newId = mockProducts.length > 0 ? Math.max(...mockProducts.map(p => p.id)) + 1 : 1;
        const newProduct = { id: newId, ...productData };
        mockProducts.push(newProduct);
        console.log('Added product (mock):', newProduct);
        return { data: { data: { id: newId, attributes: newProduct } } };
    }
    try {
        // Strapi expects the data to be wrapped in a 'data' object
        const response = await api.post('/products', { data: productData });
        return response.data;
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

export const updateProduct = async (id, productData) => {
    if (USE_MOCK_DATA) {
        await sleep(500);
        const index = mockProducts.findIndex(p => p.id === id);
        if (index !== -1) {
            mockProducts[index] = { ...mockProducts[index], ...productData };
            console.log('Updated product (mock):', mockProducts[index]);
            const productCopy = JSON.parse(JSON.stringify(mockProducts[index]));
            return { data: { data: { id: productCopy.id, attributes: productCopy } } };
        }
        return null;
    }
    try {
        const response = await api.put(`/products/${id}`, { data: productData });
        return response.data;
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

export const deleteProduct = async (id) => {
    if (USE_MOCK_DATA) {
        await sleep(500);
        const index = mockProducts.findIndex(p => p.id === id);
        if (index !== -1) {
            const deleted = mockProducts.splice(index, 1);
            console.log('Deleted product (mock):', deleted[0]);
            return { data: { data: { id: deleted[0].id, attributes: deleted[0] } } };
        }
        return null;
    }
    try {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};


export default api;
