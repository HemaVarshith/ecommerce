import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import { toast } from "react-toastify";
import { getCartItems } from "../../utils/cartUtil";
import { createOrder } from "../../utils/orderUtil";
import "./Summary.css";

function Summary({ clearCart, setIsLoggedIn }) {
  const navigate = useNavigate();
  const USER_ID = localStorage.getItem("userId");

  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = () => {
    setLoading(true);
    getCartItems(USER_ID, (response) => {
      setLoading(false);
      if (response?.status === 200) {
        setItems(response.data || []);
      } else {
        setError("Failed to load cart items");
      }
    });
  };

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.product?.price || 0) * item.quantity,
    0
  );

  const total = subtotal;

  const handlePayment = () => {
    const payload = {
      user_id: USER_ID,
      items: items.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
        total_amount:
          Number(item.product?.price || 0) * item.quantity,
      })),
    };

    createOrder(payload, (response) => {
      if (response?.status === 200) {
        clearCart?.();

        toast.success("Order Placed Successfully", {
          hideProgressBar: true,
          autoClose: 1500,
        });

        setTimeout(() => {
          navigate("/orders");
        }, 800);
      }
    });
  };

  return (
    <>
      <Navbar
        currentPage="summary"
        cartCount={items?.length || 0}
        setIsLoggedIn={setIsLoggedIn}
      />

      <div className="page-section">

        <div className="subheader">
          <button
            className="back-btn"
            onClick={() => navigate("/cart")}
          >
            ❮
          </button>

          <h2>Order Summary</h2>

          <span className="item-badge">
            {items.length} items
          </span>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            {error && <p>{error}</p>}

            {/*  SINGLE CARD */}
            <div className="summary-card-wrapper">

              {/* ITEMS */}
              <div className="summary-items">
                {items.map((item) => {
                  const price = Number(item.product?.price || 0);
                  const qty = item.quantity;

                  return (
                    <div
                      className="summary-card"
                      key={item.product_id}
                    >
                      <div className="summary-row">

                        <div className="product-col">
                          <img
                            src={item.product?.image}
                            alt={item.product?.name}
                            className="summary-image"
                          />

                          <div className="product-info">
                            <div className="product-name">
                              {item.product?.name}
                            </div>

                            <div className="product-category">
                              {item.product?.category?.name ||
                                "No category"}
                            </div>
                          </div>
                        </div>

                        <div className="price-col">
  
                             ₹{price.toLocaleString("en-IN")}
  
  
                             <span className="price-unit"> /ppi</span>
                         </div>


                        <div className="qty-col">{qty}<span className="price-unit"> Qty</span>
</div>

                        <div className="total-col">
                          ₹{(price * qty).toLocaleString("en-IN")}
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>

              {/* FOOTER */}
              <div className="summary-footer">

                <div className="price-breakdown">

                  <div className="row">
                    <span>Subtotal</span>
                    <span>
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="row">
                    <span>Shipping</span>
                    <span style={{ color: "green" }}>
                      Free
                    </span>
                  </div>

                  <div className="row">
                    <span>GST (18%)</span>
                    <span>Included</span>
                  </div>

                  <hr />

                  <div className="row total-row">
                    <span>Total</span>
                    <span>
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>

                </div>

                <button
                  className="summary-btn"
                  onClick={handlePayment}
                >
                  Proceed To Place Order
                </button>

              </div>

            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Summary;