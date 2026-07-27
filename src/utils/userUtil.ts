import { getAPI, ObjectData } from "../apiHelpers/api.ts"
import { BASE_URL } from "../constants/apiConstants";


export const getUserDetails = (
  userId: string,
  callback: (response: ObjectData) => void
) => {
  getAPI({
    baseurl: BASE_URL,
    endpoint: `/users/${userId}`,
    callback,
  });
};