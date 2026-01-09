import { configureStore } from "@reduxjs/toolkit";
import appSlice from '../store/appSlice'
import searchSlice from '../store/searchSlice'
import chatSlice from '../store/chatSlice'
const store = configureStore({
    reducer:{
        app: appSlice,
        search: searchSlice,
        chat: chatSlice,
    }

})

export default store;