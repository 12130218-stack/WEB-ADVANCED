import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Cart.css";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    address: "",
    phone: "",
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expDate: "",
    cvv: "",
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) {
      setCart(savedCart);
      const selected = {};
      savedCart.forEach((_, i) => (selected[i] = true));
      setSelectedItems(selected);
    }
  }, []);

  const updateQuantity = (i, q) => {
    setCart(cart.map((item, index) =>
      index === i ? { ...item, quantity: Number(q) } : item
    ));
  };

  const removeFromCart = (i) => {
    setCart(cart.filter((_, index) => index !== i));
  };

  const total = cart.reduce((sum, item, i) =>
    selectedItems[i] ? sum + item.price * item.quantity : sum, 0
  ).toFixed(2);

  return (
    <div className="container py-5">
      {/* ===== Stepper ===== */}
      <div className="checkout-steps mb-4">
        {["Cart", "Shipping", "Payment", "Review", "Done"].map((label, i) => (
          <div
            key={i}
            className={`step ${currentStep >= i + 1 ? "active" : ""}`}
          >
            <span>{i + 1}</span>
            <small>{label}</small>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* ===== Cart Items ===== */}
        <div className="col-lg-8">
          <div className="card checkout-card">
            <div className="card-header">
              <h5>Your Cart</h5>
            </div>

            <div className="card-body">
              {cart.length === 0 ? (
                <p className="text-muted">Your cart is empty.</p>
              ) : (
                cart.map((item, i) => (
                  <div key={i} className="cart-item">
                    <input
                      type="checkbox"
                      checked={selectedItems[i]}
                      onChange={() =>
                        setSelectedItems({ ...selectedItems, [i]: !selectedItems[i] })
                      }
                    />

                    <div className="flex-grow-1">
                      <strong>{item.name}</strong>
                      <div className="text-muted small">${item.price} each</div>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(i, e.target.value)}
                        className="form-control form-control-sm qty-input"
                      />
                    </div>

                    <div className="text-end">
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                      <button
                        className="btn btn-sm btn-outline-danger d-block mt-2"
                        onClick={() => removeFromCart(i)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="card-footer">
              <button
                className="btn btn-primary w-100"
                onClick={() => setCurrentStep(2)}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>

        {/* ===== Right Panel ===== */}
        <div className="col-lg-4">
          <div className="card checkout-card">
            <div className="card-header">
              <h5>Order Summary</h5>
            </div>

            <div className="card-body">
              <p className="d-flex justify-content-between">
                <span>Total</span>
                <strong>${total}</strong>
              </p>

              {currentStep === 2 && (
                <>
                  <h6 className="mt-3">Shipping Info</h6>
                  <input
                    className="form-control mb-2"
                    placeholder="Full Name"
                    onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })}
                  />
                  <input
                    className="form-control mb-2"
                    placeholder="Address"
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                  />
                  <input
                    className="form-control mb-2"
                    placeholder="Phone"
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                  />
                  <button
                    className="btn btn-dark w-100"
                    onClick={() => setCurrentStep(3)}
                  >
                    Continue
                  </button>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <h6 className="mt-3">Payment</h6>
                  <input className="form-control mb-2" placeholder="Card Number" />
                  <input className="form-control mb-2" placeholder="MM/YY" />
                  <input className="form-control mb-2" placeholder="CVV" />
                  <button
                    className="btn btn-success w-100"
                    onClick={() => setCurrentStep(4)}
                  >
                    Review Order
                  </button>
                </>
              )}

              {currentStep === 4 && (
                <>
                  <h6 className="mt-3">Confirm</h6>
                  <p className="small text-muted">
                    Shipping to: {shippingInfo.name}
                  </p>
                  <button
                    className="btn btn-success w-100"
                    onClick={() => setCurrentStep(5)}
                  >
                    Place Order
                  </button>
                </>
              )}

              {currentStep === 5 && (
                <div className="text-center">
                  <h5 className="text-success">Order Successful 🎉</h5>
                  <button
                    className="btn btn-primary mt-3 w-100"
                    onClick={() => setCurrentStep(1)}
                  >
                    Back to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
