import { createSlice } from "@reduxjs/toolkit";
const initialState={
    items:[]
}

export const listSlice =createSlice({
name:"list",
initialState,
reducers:{
    addToList: (state, action) => {
      
      const exists = state.items.some((item) => item.title === action.payload.title);
      if (!exists) state.items.push(action.payload);
    },
    removeFromList: (state, action) => {
     
      state.items = state.items.filter((item) => item.title !== action.payload);
    },

     toggleItem: (state, action) => {
      const exists = state.items.some((item) => item.title === action.payload.title);
      if (exists) {
        state.items = state.items.filter((item) => item.title !== action.payload.title);
      } else {
        state.items.push(action.payload);
      }
    },
    clearList: (state) => {
      state.items = [];
    },
    replaceList: (state, action) => {  // ✅ new reducer
    state.items = action.payload;
  }
}

});

export const {addToList,removeFromList,toggleItem,clearList,replaceList} =listSlice.actions;
export default listSlice.reducer;