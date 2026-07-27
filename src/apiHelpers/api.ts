import axios from "axios";
export type ObjectData = Record<string, any>;
import { BASE_URL } from "../constants/apiConstants";

const handleUnauthorized = () => {
  localStorage.removeItem("userName");
  localStorage.removeItem("userId");
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");

  window.location.replace("/login");
};


export const getAPI = async ({
  baseurl,
  endpoint,
  params,
  callback,
}: {
  baseurl: string;
  endpoint: string;
  params?: ObjectData;
  callback: (response: ObjectData) => void;
}) => {

  try {
    const token=localStorage.getItem("accessToken");

    const response = await axios.get(`${baseurl}${endpoint}`, {
      params,
      headers: {
      Accept: "application/json",
              "Content-Type": "application/json",
                  ...(token && {
               Authorization: `Bearer ${token}`,
                  }),
                }
              });

    
    callback({
      status: response.status,
      data: response.data.data,
    });

  } catch (error: any) {

  if (error?.response?.status === 401) {

  const newToken = await refreshAccessToken();

  if (newToken) {
    const retryResponse = await axios.get(`${baseurl}${endpoint}`, {
      params,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${newToken}`,
      },
    });

    callback({
      status: retryResponse.status,
      data: retryResponse.data.data,
    });

    return;
  }

  handleUnauthorized();
  return;
}

  callback({
    status: error?.response?.status || 500,
    data: error?.response?.data || { message: error.message },
  });
}
};


export const postAPI = async ({
  baseurl,
  endpoint,
  data,
  params,
  callback,
}: {
  baseurl: string;
  endpoint: string;
  params?: ObjectData;
  data: ObjectData;
  callback: (response: ObjectData) => void;
}) => {
  try {
    const token=localStorage.getItem("accessToken");
    const response = await axios.post(`${baseurl}${endpoint}`, data, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token && {
                  Authorization: `Bearer ${token}`,
                }),
      },
    });

    callback({
      status: response.status,
      data: response.data,
    });
  } catch (error: any) {

  if (error?.response?.status === 401) {

  const newToken = await refreshAccessToken();

  if (newToken) {

    const retryResponse = await axios.post(//api call
      `${baseurl}${endpoint}`,
      data,
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${newToken}`,
        },
      }
    );

    callback({
      status: retryResponse.status,
      data: retryResponse.data.data,
    });

    return;
  }

  handleUnauthorized();
  return;
}

  callback({
    status: error?.response?.status || 500,
    data: error?.response?.data || { message: error.message },
  });
}
};


export const putAPI = async ({
  baseurl,
  endpoint,
  data,
  params,
  callback,
}: {
  baseurl: string;
  endpoint: string;
  params?: ObjectData;
  data: ObjectData;
  callback: (response: ObjectData) => void;
}) => {
  try {
    const token=localStorage.getItem("accessToken");
    const response = await axios.put(`${baseurl}${endpoint}`, data, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token && {
                  Authorization: `Bearer ${token}`,
                }),
      },
    });

    callback({
      status: response.status,
      data: response.data,
    });
  } catch (error: any) {

  if (error?.response?.status === 401) {

  const newToken = await refreshAccessToken();

  if (newToken) {

    const retryResponse = await axios.put(
      `${baseurl}${endpoint}`,
      data,
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${newToken}`,
        },
      }
    );

    callback({
      status: retryResponse.status,
      data: retryResponse.data.data,
    });

    return;
  }

  handleUnauthorized();
  return;
}

  callback({
    status: error?.response?.status || 500,
    data: error?.response?.data || { message: error.message },
  });
}
};


export const deleteAPI = async ({
  baseurl,
  endpoint,
  params,
  callback,
}: {
  baseurl: string;
  endpoint: string;
  params?: ObjectData;
  callback: (response: ObjectData) => void;
}) => {
  try {
    const token=localStorage.getItem("accessToken");
    const response = await axios.delete(`${baseurl}${endpoint}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token && {
                  Authorization: `Bearer ${token}`,
                }),
      },
    });

    callback({
      status: response.status,
      data: response.data,
    });
  } catch (error: any) {

  if (error?.response?.status === 401) {

  const newToken = await refreshAccessToken();

  if (newToken) {

    const retryResponse = await axios.delete(
      `${baseurl}${endpoint}`,
      {
        headers: {
          Authorization: `Bearer ${newToken}`,
        },
      }
    );

    callback({
      status: retryResponse.status,
      data: retryResponse.data.data,
    });

    return;
  }

  handleUnauthorized();
  return;
}

  callback({
    status: error?.response?.status || 500,
    data: error?.response?.data || { message: error.message },
  });
}
};

export const refreshAccessToken = async () => {
  try {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
      handleUnauthorized();
      return null;
    }

    console.log("Refresh API triggered");

    const res = await axios.post(`${BASE_URL}/refresh`, {
      refresh_token: refreshToken,
    });

    const newAccessToken = res.data.access_token;

    localStorage.setItem("accessToken", newAccessToken);

    console.log("New access token received");

    return newAccessToken;
  } catch (err) {
    console.log("Refresh failed");
    handleUnauthorized();
    return null;
  }
};