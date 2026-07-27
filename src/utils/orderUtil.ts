import {
  getAPI,
  postAPI,
  putAPI,
  deleteAPI,
} from "../apiHelpers/api";
 
import { BASE_URL } from "../constants/apiConstants";
 
const ORDER_API = "/orders";

 
/**
 * CREATE ORDER
 */
export function createOrder(
  data: any,
  callback: (response: any) => void
): void {
  postAPI({
    baseurl: BASE_URL,
    endpoint: ORDER_API,
    data,
    callback,
  });
}
 
/**
 * GET ORDERS
 */
export function getOrders(userId: string, callback: (response: any) => void): void {
    console.log("[abc] 5")
  if (!userId) {
    console.error("userId is missing");
    return;
  }

  console.log(" getOrders userId:", userId);

  getAPI({
    baseurl: BASE_URL,
    endpoint: ORDER_API,
    params: {
      user_id: userId,
    },
    callback,
  });
}
/**
 * UPDATE ORDER
 */
export function updateOrder(
  orderId: number,
  data: any,
  callback: (response: any) => void
): void {
  putAPI({
    baseurl: BASE_URL,
    endpoint: `${ORDER_API}/${orderId}`,
    data,
    callback,
  });
}
 
/**
 * DELETE ORDER
 */
export function deleteOrder(
  orderId: number,
  callback: (response: any) => void
): void {
  deleteAPI({
    baseurl: BASE_URL,
    endpoint: `${ORDER_API}/${orderId}`,
    callback,
  });
}
 