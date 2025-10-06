const Wishlist = ({ wishlist, removeFromWishlist }) => {
  return (
    <div>
      <h1>Wishlist</h1>
      {wishlist.length === 0 ? <p>No items in wishlist</p> : (
        wishlist.map(item => (
          <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <h3>{item.name}</h3>
            <p>{item.from} → {item.to}</p>
            <p>Price: ₹{item.price}</p>
            <button onClick={() => removeFromWishlist(item.id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Wishlist;
