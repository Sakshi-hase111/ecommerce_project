
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h1>Product List</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {products.map(product => (
                    <div key={product._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                        <img src={product.imageUrl} alt={product.name} width="150" />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p><strong>${product.price}</strong></p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
