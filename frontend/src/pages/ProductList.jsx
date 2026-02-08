import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/ProductList.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [prices, setPrices] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed');
        return res.json();
      })
      .then(async (data) => {
        setProducts(data);

        // fetch price for each product (first SKU)
        const results = await Promise.all(
          data.map(p =>
            p.skus[0]
              ? fetch(`/api/stock-price/${p.skus[0].code}`)
                  .then(r => r.json())
                  .then(info => ({ id: p.id, price: info.price }))
                  .catch(() => null)
              : Promise.resolve(null)
          )
        );

        const priceMap = {};
        results.forEach(r => {
          if (r) priceMap[r.id] = r.price;
        });
        setPrices(priceMap);
      })
      .catch(() => {
        window.alert('Could not load products. Make sure the server is running.');
      });
  }, []);

  const handleProductClick = (product) => {
    const slug = `${product.id}-${product.brand.toLowerCase().replace(/\s+/g, '-')}`;
    navigate(`/product/${slug}`);
  };

  return (
    <div className="plp">
      <header className="plp-header">
        <button className="menu-btn" onClick={() => window.alert('Menu')}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="avatar" onClick={() => window.alert('Profile')}></div>
      </header>

      <div className="plp-content">
        <p className="greeting">Hi Mr. Michael,</p>
        <h1 className="welcome">Welcome Back!</h1>
        <h2 className="section-title">Our Products</h2>

        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              price={prices[product.id]}
              onClick={() => handleProductClick(product)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
