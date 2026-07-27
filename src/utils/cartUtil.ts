import { postAPI, getAPI, putAPI, deleteAPI } from "../apiHelpers/api";
import { BASE_URL, CART_API } from "../constants/apiConstants";

/**
 * ADD TO CART
 */
export function addCartItems(
  cartData: any,
  callback: (response: any) => void
) {
  postAPI({
    baseurl: BASE_URL,
    endpoint: CART_API,
    data: cartData,
    callback,
  });
}

/**
 * GET CART ITEMS
 */
export function getCartItems(
  userId: string,
  callback: (response: any) => void
) {
  getAPI({
    baseurl: BASE_URL,
    endpoint: CART_API,
    params: {
      user_id: userId,
    },
    callback,
  });
}

/**
 * UPDATE CART ITEM (quantity change)
 */
export function updateCartItem(
  cartId: number,
  data: any,
  callback: (response: any) => void
) {
  putAPI({
    baseurl: BASE_URL,
    endpoint: `${CART_API}/${cartId}`,
    data,
    callback,
  });
}

/**
 * DELETE CART ITEM
 */
export function removeCartItem(
  product_id: number,
  callback: (response: any) => void
) {
  deleteAPI({
    baseurl: BASE_URL,
    endpoint: `${CART_API}/${product_id}`,
    callback,
  });
}