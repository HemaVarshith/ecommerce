import axios from "axios";
import { BASE_URL } from "../constants/apiConstants";

/**
 * LOGIN API
 */
export function loginUser(
  data: any,
  callback: (data: any | null, error: any | null) => void
) {
  axios
    .post(`${BASE_URL}/login`, data)
    .then((response) => {
      callback(response.data, null);
    })
    .catch((error) => {
      callback(null, error.response?.data || "Server error");
    });
}