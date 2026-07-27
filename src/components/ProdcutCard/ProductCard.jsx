import { toast } from "react-toastify";
import { MdBlock } from "react-icons/md";
function ProductCard({
  id,
  name,
  image,
  price,
  qty,
  maxQty,
  minQty=0,
  showQuantityControls,
  showAddToCart,
  showBuyNow,
  showRemove,
  onQuantityIncrease,
  onQuantityDecrease,
  onAddToCart,
  onBuyNow,
  onRemove,
}) {
  return (
    <div className="productCard">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p>
        ₹{Number(price || 0).toLocaleString("en-IN")}
      </p>

      <div className="qtyBox">
        {showQuantityControls ? (
          <>
        <button
         type="button"
          className={`qtyBtn ${qty <= minQty ? "qtyDisabled" : "qtyDecrease"}`}
          style={{
              cursor: qty <= minQty ? "not-allowed" : "pointer",
    
              }}
          onClick={() => {
             if (qty <= minQty) {
              toast.warning(`Minimum quantity allowed is ${minQty}`);
               return;
                }

            onQuantityDecrease?.(id);
             }}
              >
              -
           </button>

        <span className="qtyTxt">{qty}</span>

        <button
          type="button"
          className={`qtyBtn ${qty >= maxQty ? "qtyDisabled" : "qtyIncrease"}`}
          style={{ cursor: qty >= maxQty ? "not-allowed" : "pointer" }}
           onClick={() => {
           if (qty >= maxQty) {
            toast.warning(`Maximum quantity allowed is ${maxQty}`);
            return;
           }

            onQuantityIncrease?.(id);
           }}
           >
            +
          </button>
        </>
        ) : (
          <span className="qtyTxt">Qty: {qty}</span>
        )}
      </div>



      {showAddToCart && (
        <button
          className="addCart"
          onClick={() => onAddToCart?.(id)}
        >
          Add to Cart
        </button>
      )}

      {showBuyNow && (
        <button
          className="buyBtn"
          onClick={() => onBuyNow?.(id)}
        >
          Buy Now
        </button>
      )}

      {showRemove && (
        <button
          className="remove-btn"
          onClick={() => onRemove?.(id)}
        >
          Remove
        </button>
      )}
    </div>
  );
}

export default ProductCard;