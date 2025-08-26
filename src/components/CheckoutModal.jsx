import React, {useState} from 'react'
import { mockPayment } from '../utils/mockPayment'


export default function CheckoutModal({open,onClose,amount, onSuccess}){
const [loading,setLoading] = useState(false)
const [error,setError] = useState('')


if(!open) return null


async function handlePay(){
setLoading(true); setError('')
try{
const res = await mockPayment(amount)
onSuccess(res)
onClose()
}catch(err){
setError(err.message)
}finally{setLoading(false)}
}


return (
<div style={{position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,0.4)'}}>
<div style={{width:360,background:'white',padding:18,borderRadius:12}}>
<h3>Mock Checkout</h3>
<p className="sub">Total payment: ₹{amount}</p>
{error && <div style={{color:'red'}}>{error}</div>}
<div style={{display:'flex',gap:8,marginTop:12}}>
<button className="input" onClick={onClose} disabled={loading}>Cancel</button>
<button className="checkout" onClick={handlePay} disabled={loading}>{loading ? 'Processing...' : 'Pay (mock)'}</button>
</div>
</div>
</div>
)
}