import { useState, useEffect } from "react";
import "../../styles/Orders.css"
import { getOrders } from "../../utils/orderUtil";
import { USER_ID } from "../../constants/users";
import Navbar from "../../components/Navbar/Navbar";
import { useNavigate } from "react-router-dom";
import OrderTable from "../../components/OrderTable/OrderTable";

function Orders({setIsLoggedIn}) {
  const [orders, setOrders] = useState([]);
  const navigate=useNavigate();

  useEffect(() => {
    getOrders(USER_ID, (response) => {
      setOrders(response.data || []);
    });
  }, []);

  return (
    <div>
      <Navbar currentPage="orders"  setIsLoggedIn={setIsLoggedIn} />

    <div className="pagesection">
        <div className="subheader">
          <button className="back-btn" onClick={()=>{navigate("/")}}>
                    ❮
          </button>
          <h2 >Orders</h2>

        </div>
        <div> 
           {orders.length === 0 ? (
            <p>No Orders Yet</p>
          ) : (
            orders.map((order) => (
              <OrderTable
                key={order.order_id}
                order={order}
              />
            ))
          )}
        </div>
   </div>
   </div>
  );
}

export default Orders;