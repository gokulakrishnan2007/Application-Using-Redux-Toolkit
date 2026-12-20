import { createSlice } from "@reduxjs/toolkit";
import productsData from "../data/ProductCard";

const productSlice = createSlice({
  name: "products",
  initialState: { products: productsData.products },
  reducers: {},
});

export default productSlice.reducer;