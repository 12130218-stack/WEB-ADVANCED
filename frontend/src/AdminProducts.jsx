import { useEffect, useState } from "react";
import axios from "axios";
import"../src/styles/Admin.css"

const API_URL = "http://localhost:5000/products";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", description: "", image: null });
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    axios.get(API_URL)
      .then(response => setProducts(response.data))
      .catch(error => console.error("Error loading products:", error));
  };

  const handleFileChange = (e) => {
    setNewProduct({ ...newProduct, image: e.target.files[0] });
  };

  const addProduct = () => {
    const formData = new FormData();
    formData.append("name", newProduct.name);
    formData.append("price", newProduct.price);
    formData.append("description", newProduct.description);
    if (newProduct.image) formData.append("image", newProduct.image);

    axios.post(API_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then(response => {
      setProducts([...products, response.data]);
      resetForm();
    })
    .catch(error => console.error("Error adding product:", error));
  };

  const editProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price,
      description: product.description,
      image: null,
    });
  };

  const updateProduct = () => {
    if (!editingProduct) {
      console.error("No product is being edited");
      return;
    }

    const formData = new FormData();
    formData.append("name", newProduct.name);
    formData.append("price", newProduct.price);
    formData.append("description", newProduct.description);
    if (newProduct.image) formData.append("image", newProduct.image);

    axios.post(`${API_URL}/${editingProduct.id}?_method=PUT`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then(response => {
      setProducts(products.map(product => product.id === editingProduct.id ? response.data : product));
      resetForm();
    })
    .catch(error => console.error("Error updating product:", error));
  };

  const deleteProduct = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => setProducts(products.filter(product => product.id !== id)))
      .catch(error => console.error("Error deleting product:", error));
  };

  const resetForm = () => {
    setNewProduct({ name: "", price: "", description: "", image: null });
    setEditingProduct(null);
  };

  return (
    <div>
      <h2>Admin Products</h2>
      <div>
        <input type="text" placeholder="Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
        <input type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} />
        <input type="text" placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} />
        <input type="file" onChange={handleFileChange} />
        <button onClick={editingProduct ? updateProduct : addProduct}>
          {editingProduct ? "Update Product" : "Add Product"}
        </button>
      </div>

      <ul>
        {products.length > 0 ? (
          products.map((product) => (
            <li key={product.id}>
              <strong>{product.name}</strong> - ${product.price}
              <p>{product.description}</p>
              {product.image && <img src={product.image} alt={product.name} width="50" />}
              <button onClick={() => editProduct(product)}>Edit</button>
              <button onClick={() => deleteProduct(product.id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No products available.</p>
        )}
      </ul>
    </div>
  );
};

export default AdminProducts;
