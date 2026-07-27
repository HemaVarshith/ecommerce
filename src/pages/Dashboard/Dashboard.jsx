import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import { toast } from "react-toastify";
/*import "../../pages/Dashboard/Dashboard.module.css";*/
import styles from "./Dashboard.module.css"
import "react-toastify/dist/ReactToastify.css";

import { getProducts } from "../../utils/productUtil";
import ProductCard from "../../components/ProdcutCard/ProductCard";
import {
  addCartItems,
  getCartItems,
} from "../../utils/cartUtil";
  
const banners = [
    {
      image: "src/assets/images/mobile_and_techs.png",
      bgColor: "#facba5",
    },
    {
      image: "src/assets/images/home_appliances.png",
      bgColor: "#edc0d4",
    },
    {
      image: "src/assets/images/fragrances.png",
      bgColor: "#e3e1d2",
    },
  ];

function Dashboard({setIsLoggedIn}) {
  const navigate = useNavigate();
  const USER_ID = localStorage.getItem("userId");
  const [search, setSearch] = useState("");
  /*const [message, setMessage] = useState("");*/
  const [productsData, setProductsData] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [qtyMap, setQtyMap] = useState({});

  const [currentBanner, setCurrentBanner] = useState(0);

  // Banner auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCartItems();
  }, []);


  // Get products from backend
  
  const fetchProducts = () => {
    getProducts((response) => {
      if (response.status === 200) {
        setProductsData(response.data || []);
      } else {
        console.log("Product API Error:", response);
      }
    });
  };

  // Get cart count from backend
  const fetchCartItems = () => {
    getCartItems(USER_ID, (response) => {
      if (response.status === 200) {
        console.log("response ",response)
        setCartItems(response.data);
      } else {
        console.log("Cart API Error:", response);
      }
    });
  };



  // Quantity handlers
  const increaseQty = (id) => {
    setQtyMap((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const decreaseQty = (id) => {
    setQtyMap((prev) => {
      const currentQty = prev[id] || 1;

      return {
        ...prev,
        [id]: currentQty > 1 ? currentQty - 1 : 1,
      };
    });
  };

  const getQty = (id) => qtyMap[id] || 1;

  // Add to cart
  const handleAddToCart = (product) => {
    const cartData = {
      product_id: Number(product.id),
      user_id: USER_ID,
      quantity: Number(getQty(product.id)),
    };

    addCartItems(cartData, (response) => {
      if (response.status === 200 || response.status === 201) {
        fetchCartItems();

        toast.success(
          <div className="toastContent">
          <img src={product.image} alt={product.name} />
          <div>
             <p className="toastTitle">{product.name}</p>
             <p className="toastSub">Added to cart successfully</p>
          </div>
          </div>,
           {
            className: "successToast",
            hideProgressBar: true,
            autoClose: 1500
            }
           );

        /*setTimeout(() => {
          setMessage("");
        }, 1000);*/
      } else {
        console.log("Failed to add cart item");
      }
    });
  };

  // Buy now
  const handleBuyNow = (product) => {
    const cartData = {
      product_id: Number(product.id),
      user_id: USER_ID,
      quantity: Number(getQty(product.id)),
    };

    addCartItems(cartData, (response) => {
      if (response.status === 200 || response.status === 201) {
        fetchCartItems();
        navigate("/cart");
      } else {
        console.log("Failed to add cart item");
      }
    });
  };

  // Search filter
  const filteredProducts = (productsData || []).filter((product) =>
    product?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar
        currentPage="Dashboard"
        search={search}
        setSearch={setSearch}
        cartCount={(cartItems && cartItems.length) || 0}
        setIsLoggedIn={setIsLoggedIn}
      />

      <div className={'pagesection'}>
        {/* Banner */}
        <div
          className={styles.banner}
          style={{
            backgroundColor: banners[currentBanner].bgColor,
          }}
        >
          <img
            src={banners[currentBanner].image}
            alt="Banner"
            className={styles.bannerImg}
          />
        </div>
        <div>
        {/*{message && (
          <p className={'successMessage'}>
            {message}
          </p>
        )}*/}

        {/* Products */}
        <div className={styles.productsGrid}>
         {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              image={product.image}
              price={product.price}
              maxQty={product.stock_quantity}
              minQty={1}
              qty={getQty(product.id)}
              showQuantityControls={true}
              showAddToCart={true}
              showBuyNow={true}
              showRemove={false}
              onQuantityIncrease={increaseQty}
              onQuantityDecrease={decreaseQty}
              onAddToCart={() => handleAddToCart(product)}
              onBuyNow={() => handleBuyNow(product)}
            />
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

export default Dashboard;