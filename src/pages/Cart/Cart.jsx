import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { useNavigate } from "react-router-dom";

import {
  getCartItems,
  removeCartItem,
  updateCartItem,
} from "../../utils/cartUtil";
import ProductCard from "../../components/ProdcutCard/ProductCard";
//import { USER_ID } from "./constants/users";

function Cart({setIsLoggedIn}) {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState([]);
  const USER_ID = localStorage.getItem("userId");

  useEffect(() => {
    fetchCart();
  }, []);


  //  FETCH CART
  const fetchCart = () => {
    getCartItems(USER_ID, (response) => {
      if (response.status === 200) {
        console.log("CART RESPONSE:", response.data);

        setCartData(response.data);
      } else {
        console.log("Failed to fetch cart:", response);
      }
    });
  };


console.log("[cartData] ",cartData)
  //  TOTAL PRICE
  const totalPrice = cartData.reduce(
    (total, item) =>
      total + Number(item.product.price || 0) * item.quantity,
    0
  );

  //  REMOVE ITEM
  const handleRemoveFromCart = (product_id) => {
    removeCartItem(product_id, (response) => {
      if (response.status === 200) {
        fetchCart();
      } else {
        console.log("Delete error:", response);
      }
    });
  };

  //  UPDATE QUANTITY
  const handleUpdateQuantity = (product_id, newQuantity) => {
    const payload = {
      user_id: USER_ID,
      product_id: product_id,
      quantity: newQuantity,
    };

    updateCartItem(product_id, payload, (response) => {
      if (response.status === 200) {
        fetchCart();
      } else {
        console.log("Update error:", response);
      }
    });
  };

  return (
  <>
      <Navbar
        currentPage="cart"
        cartCount={cartData.length}
        setIsLoggedIn={setIsLoggedIn}

      />
    <div className="page-section">
        <div className="subheader">
          <button className="back-btn" onClick={()=>{navigate("/")}}>
                    ❮
          </button>
          <h2 >Cart</h2>

        </div>
        <div> 
            {cartData.length === 0 ? (
            <p className="empty-msg">No products added</p>
          ) : (
            <>
              <div className="cart-items">
                {cartData.map((item) => (
                  
                    <ProductCard
                      key={item.product_id}
                      id={item.product_id}
                      name={item.product.name}
                      image={item.product.image}
                      price={item.product.price}
                      qty={item.quantity}
                      maxQty={item.product.stock_quantity}
                      minQty={1}
                      showQuantityControls={true}
                      showAddToCart={false}
                      showBuyNow={false}
                      showRemove={true}
                      onQuantityIncrease={() =>
                        handleUpdateQuantity(
                          item.product_id,
                          item.quantity + 1
                        )
                      }
                      onQuantityDecrease={() =>
                        item.quantity > 1 &&
                        handleUpdateQuantity(
                          item.product_id,
                          item.quantity - 1
                        )
                      }
                      onRemove={() =>
                        handleRemoveFromCart(item.product_id)
                      }
                    />
                  
                  ))}
                  
              </div>

              <h3 className="total">
                Total: ₹{totalPrice.toLocaleString("en-IN")}
              </h3>

              <button
                className="buy-all-btn"
                onClick={() =>
                  navigate("/summary", {
                    state: { items: cartData },
                  })
                }
              >
                Proceed to Buy
              </button>
            </>
          )}
        </div>
    </div>
  </> 
  );
}

export default Cart;