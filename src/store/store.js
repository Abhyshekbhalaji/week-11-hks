import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './cartSlice'
import ListReducer from './listSlice';

const store = configureStore({
    reducer:{
        cart:cartReducer,
        list:ListReducer
    }
});

export default store;