import React from 'react'


export default function Cart({cart, onRemove, onCheckout}){
const total = cart.reduce((s,i)=>s + i.price * i.qty, 0)
return (
<div className="cart">
<h3>Your Cart</h3>
{cart.length === 0 ? (
<div className="empty">Cart is empty — add some art!</div>
) : (
<div>
{cart.map(item => (
<div className="item" key={item.id}>
<img src={item.image} alt={item.name} />
<div style={{flex:1}}>
<div style={{fontWeight:600}}>{item.name}</div>
<div style={{color:'#6b7280',fontSize:13}}>{item.artist}</div>
<div style={{marginTop:6}}>₹{item.price} x {item.qty}</div>
</div>
<div>
<button className="input" onClick={()=>onRemove(item.id)}>Remove</button>
</div>
</div>
))}
<div className="total"><div>Total</div><div>₹{total}</div></div>
<button className="checkout" onClick={()=>onCheckout(total)}>Checkout</button>
</div>
)}
</div>
)
}