const Cart = ({ cart, removeFromCart }) => {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <h1>Cart</h1>
      {cart.length === 0 ? <p>No items in cart</p> : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
              <h3>{item.name}</h3>
              <p>{item.from} → {item.to}</p>
              <p>Price: ₹{item.price}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <h2>Total: ₹{total}</h2>
        </>
      )}
    </div>
  );
};

export default Cart;
