import { createSlice } from "@reduxjs/toolkit";
const fetchStatusSlice = createSlice({
    name:"fetchStatus",
    initialState:{
        fetchDone:false, //panding vs done=true;
        currentlyFeching:false,
    },
    reducers:{
        marktFetchDone:(state)=>{
             state.fetchDone=true;
        },
        markFetchingStarted:(state)=>{
         state.currentlyFeching=true;
        },
        markFetchingEnd:(state)=>{
         state.currentlyFeching=false;
        },
    }
});

export const fetchStatusAction=fetchStatusSlice.actions;
export default fetchStatusSlice;
