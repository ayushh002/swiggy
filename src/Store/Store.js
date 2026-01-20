import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./CartSlice";

const GlobalStore = configureStore({
    reducer:{
        cartSlice: CartReducer
    }
})
export default GlobalStore;