const TrainCard = ({ train, addToCart, addToWishlist }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{train.name}</h3>
      <p>{train.from} → {train.to}</p>
      <p>Price: ₹{train.price}</p>
      <button onClick={() => addToCart(train)}>Add to Cart</button>
      <button onClick={() => addToWishlist(train)}>Add to Wishlist</button>
    </div>
  );
};

export default TrainCard;
