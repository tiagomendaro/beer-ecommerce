function ProductCard({ product, price, onClick }) {
  const formatPrice = (cents) => {
    if (cents == null) return '...';
    return '$' + (cents / 100).toFixed(2);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    window.alert(`Added ${product.brand} to cart`);
  };

  return (
    <div className="product-card" onClick={onClick}>
      <h3 className="card-brand">{product.brand}</h3>
      <img className="card-image" src={product.image} alt={product.brand} />
      <div className="card-footer">
        <span className="card-price">{formatPrice(price)}</span>
        <button className="card-add" onClick={handleAdd}>+</button>
      </div>
    </div>
  );
}

export default ProductCard;
