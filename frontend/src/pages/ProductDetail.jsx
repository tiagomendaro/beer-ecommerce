import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/ProductDetail.scss';

function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const productId = parseInt(slug.split('-')[0]);

  const [product, setProduct] = useState(null);
  const [selectedSku, setSelectedSku] = useState(null);
  const [stockPrice, setStockPrice] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);

  // load product info
  useEffect(() => {
    fetch('/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed');
        return res.json();
      })
      .then(data => {
        const found = data.find(p => p.id === productId);
        if (!found) {
          window.alert('Product not found');
          navigate('/products');
          return;
        }
        setProduct(found);
        setSelectedSku(found.skus[0]?.code);
      })
      .catch(() => {
        window.alert('Error loading product details');
        navigate('/products');
      });
  }, [productId, navigate]);

  // poll stock/price every 5 seconds
  useEffect(() => {
    if (!selectedSku) return;

    const fetchStockPrice = () => {
      fetch(`/api/stock-price/${selectedSku}`)
        .then(res => res.json())
        .then(data => setStockPrice(data))
        .catch(() => {});
    };

    fetchStockPrice();
    const interval = setInterval(fetchStockPrice, 5000);
    return () => clearInterval(interval);
  }, [selectedSku]);

  const handleSkuChange = (code) => {
    setSelectedSku(code);
    setStockPrice(null);
  };

  if (!product) {
    return <div className="pdp"><p style={{ padding: '20px' }}>Loading...</p></div>;
  }

  const formatPrice = (cents) => '$' + (cents / 100).toFixed(2);

  const currentSkuName = product.skus.find(s => s.code === selectedSku)?.name;

  const handleAddToCart = () => {
    const priceStr = stockPrice ? formatPrice(stockPrice.price) : 'N/A';
    window.alert(`Added to cart:\n${product.brand} - ${currentSkuName}\nPrice: ${priceStr}`);
  };

  return (
    <div className="pdp">
      <div className="pdp-header">
        <button className="back-btn" onClick={() => navigate('/products')}>
          &#8592;
        </button>
        <h1>Detail</h1>
        <button className="more-btn" onClick={() => window.alert('More options')}>
          &bull;&bull;&bull;
        </button>
      </div>

      <div className="pdp-image">
        <img src={product.image} alt={product.brand} />
      </div>

      <div className="pdp-info">
        <div className="info-header">
          <span className="brand-name">{product.brand}</span>
          <span className="price">
            {stockPrice ? formatPrice(stockPrice.price) : '...'}
          </span>
        </div>

        <p className="meta">
          Origin: {product.origin} &nbsp;|&nbsp; Stock: {stockPrice ? stockPrice.stock : '...'}
        </p>

        <div className="description-section">
          <h3>Description</h3>
          <p className={`description-text ${showFullDesc ? '' : 'collapsed'}`}>
            {product.information}
          </p>
          <button className="read-more" onClick={() => setShowFullDesc(!showFullDesc)}>
            {showFullDesc ? 'Show less' : 'Read more'}
          </button>
        </div>

        <div className="size-section">
          <h3>Size</h3>
          <div className="size-options">
            {product.skus.map(sku => (
              <button
                key={sku.code}
                className={`size-pill ${selectedSku === sku.code ? 'selected' : ''}`}
                onClick={() => handleSkuChange(sku.code)}
              >
                {sku.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pdp-bottom">
        <button className="cart-btn" onClick={() => window.alert('Shopping cart')}>
          &#128722;
        </button>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
