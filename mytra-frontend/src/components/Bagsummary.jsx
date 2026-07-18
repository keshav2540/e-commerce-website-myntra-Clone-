import { useSelector } from "react-redux";
const Bagsummary=()=>{
   const items = useSelector((store) => store.items);
       const bag = useSelector((store) => store.bag);
      const cartItems=items.filter((it)=>bag.includes(it.id));
      console.log(cartItems);

    const bagSummary = {
      totalItem: cartItems.length,
      totalMRP: cartItems.reduce(
        (accumulator, currentValue) => accumulator + currentValue.current_price,
        0,
      ),
    };
    return (
        <div className='bag-summary'>    
    <div className="bag-details-container">
    <div className="price-header">PRICE DETAILS ({bagSummary.totalItem} Items) </div>
    <div className="price-item">
      <span className="price-item-tag">Total MRP</span>
      <span className="price-item-value">₹{bagSummary.totalMRP}</span>
    </div>
    <div className="price-item">
      <span className="price-item-tag">Discount on MRP</span>
      <span className="price-item-value priceDetail-base-discount">-₹{bagSummary.totalMRP/10}</span>
    </div>
    <div className="price-item">
      <span className="price-item-tag">Convenience Fee</span>
      <span className="price-item-value">₹99</span>
    </div>
    <hr/>
    <div className="price-footer">
      <span className="price-item-tag">Total Amount</span>
      <span className="price-item-value">₹{(bagSummary.totalMRP*90+9900)/100}</span>
    </div>
  </div>
  <button className="btn-place-order">
    <div className="css-xjhrni">PLACE ORDER</div>
  </button>
 </div>);

}
export default Bagsummary;