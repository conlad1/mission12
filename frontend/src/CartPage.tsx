import { useCart } from './CartContext';

function CartPage({ onContinueShopping }: { onContinueShopping: () => void }) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } =
    useCart();

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Shopping Cart</h1>
        <button
          className="btn btn-outline-primary"
          onClick={onContinueShopping}
        >
          &larr; Continue Shopping
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-secondary">Your cart is empty</h4>
          <button
            className="btn btn-primary mt-3"
            onClick={onContinueShopping}
          >
            Browse Books
          </button>
        </div>
      ) : (
        <>
          {/* Cart table using Bootstrap table classes */}
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Author</th>
                  <th className="text-center">Price</th>
                  <th className="text-center">Quantity</th>
                  <th className="text-center">Subtotal</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.book.bookId}>
                    <td className="fw-semibold">{item.book.title}</td>
                    <td className="text-secondary">{item.book.author}</td>
                    <td className="text-center">
                      ${item.book.price.toFixed(2)}
                    </td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() =>
                            updateQuantity(
                              item.book.bookId,
                              item.quantity - 1
                            )
                          }
                        >
                          &minus;
                        </button>
                        <span className="fw-semibold" style={{ minWidth: 24 }}>
                          {item.quantity}
                        </span>
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() =>
                            updateQuantity(
                              item.book.bookId,
                              item.quantity + 1
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="text-center fw-semibold">
                      ${item.subtotal.toFixed(2)}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => removeFromCart(item.book.bookId)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total and actions */}
          <div className="row justify-content-end mt-3">
            <div className="col-12 col-md-4">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h5 className="card-title fw-semibold mb-3">Order Summary</h5>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">
                      Items (
                      {items.reduce((sum, item) => sum + item.quantity, 0)})
                    </span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-semibold fs-5">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <button
                    className="btn btn-outline-secondary w-100 mt-3"
                    onClick={() => {
                      clearCart();
                    }}
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
