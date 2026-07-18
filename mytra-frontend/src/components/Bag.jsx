import { useSelector } from "react-redux";
import BagItem from "./BagItem";
import Bagsummary from "./Bagsummary";
const Bag = () => {
       const items = useSelector((store) => store.items);
       const bag = useSelector((store) => store.bag);

       const cartItems=items.filter((it)=>bag.includes(it.id));
       
  return (
      <main>
        <div className='bag-page'> 
         { cartItems.map((item)=><BagItem item={item}></BagItem>)}
          <Bagsummary></Bagsummary>
          
        </div>
      </main>
  );
};
export default Bag;
