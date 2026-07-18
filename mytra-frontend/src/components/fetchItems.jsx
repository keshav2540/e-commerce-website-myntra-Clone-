import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusAction } from "../store/fetchStatusSlice";

const FetchItems=()=>{
const fetchStatus=useSelector(store=>store.fetchStatus);
const dispatch=useDispatch();
useEffect(()=>{
    console.log(fetchStatusAction);
    if(fetchStatus.fetchDone) return;
    const controller=new AbortController();
    const signal=controller.signal;
    dispatch(fetchStatusAction.markFetchingStarted());
    fetch("http://localhost:8080/items",{signal})
    .then((res)=>res.json())
    .then(({items})=>{
        dispatch(fetchStatusAction.marktFetchDone());
        dispatch(fetchStatusAction.markFetchingEnd());
        dispatch(itemsActions.addInitialItems(items));
    });
     return ()=>{
        controller.abort();
     };
},[fetchStatus.fetchDone]);

return <></>
}
export default FetchItems;