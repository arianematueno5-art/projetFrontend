// api/service.js
import kyInstance from "./kyInstance";

export const get = async (endpoint) => {
  return await kyInstance
    .get(endpoint)
    .json();
};

export const post = async (
  endpoint,
  data
) => {
  return await kyInstance
    .post(endpoint, {
      json: data,
    })
    .json();
};

export const put = async (
  endpoint,
  data
) => {
  return await kyInstance
    .put(endpoint, {
      json: data,
    })
    .json();
};

export const patch = async (
  endpoint,
  data
) => {
  return await kyInstance
    .patch(endpoint, {
      json: data,
    })
    .json();
};

export const del = async (
  endpoint
) => {
  return await kyInstance
    .delete(endpoint)
    .json();
};

