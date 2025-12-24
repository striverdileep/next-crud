import { configureStore } from "@reduxjs/toolkit";

import PostsReducer from "./PostsSlice";

const store = configureStore({
  reducer:PostsReducer
});

export default store;
