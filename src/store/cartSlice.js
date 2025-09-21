import { createSlice } from "@reduxjs/toolkit"

const initialState={
    items:[]
}

 const cartSlice=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addToTheCart:(state,action)=>{
                state.items.push(action.payload)
        },
        removeFromTheCart:(state,action)=>{
            state.items = state.items.filter((_, i) => i !== action.payload);
        },
        updateQuantity:(state,action)=>{
               const { index, quantity } = action.payload;
      if (state.items[index]) state.items[index].quantity = quantity;
        },
         clearCart: (state) => {
      state.items = [];
    }

    }

})

export const {addToTheCart, removeFromCart, updateQuantity, clearCart}=cartSlice.actions;
export default cartSlice.reducer;
