import { useState } from 'react';

function AddProduct() {
    const [product, setProduct] = useState({ name: '', price: '', description: '' });

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch('"http://localhost:5000/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        }).then(() => alert('Product added!'));
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Product Name" onChange={handleChange} required />
            <input name="price" placeholder="Price" type="number" onChange={handleChange} required />
            <textarea name="description" placeholder="Description" onChange={handleChange} />
            <button type="submit">Add Product</button>
        </form>
    );
}

export default AddProduct;
