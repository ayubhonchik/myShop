import axios from "axios";

const API_URL = "https://69304e5b778bbf9e0070d2cf.mockapi.io/products";

export async function getProducts() {

  const res = await axios.get(API_URL);
  return res.data;
}




