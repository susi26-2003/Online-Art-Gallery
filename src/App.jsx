import React, {useMemo, useState} from 'react'
import artworksData from './data/artworks'
import './styles/App.css'
import FilterBar from './components/FilterBar'
import Gallery from './components/Gallery'
import Cart from './components/Cart'
import CheckoutModal from './components/CheckoutModal'


export default function App(){
const [search,setSearch] = useState('')
const [category,setCategory] = useState('')
const [sort,setSort] = useState('new')
const [cart,setCart] = useState([])
const [checkingOut,setCheckingOut] = useState(false)


const categories = useMemo(()=>{
const s = new Set(artworksData.map(a=>a.category))
return [...s]
},[])
function addToCart(art){
setCart(prev=>{
const found = prev.find(i=>i.id===art.id)
if(found) return prev.map(i=> i.id===art.id? {...i, qty: i.qty+1}: i)
return [...prev, {...art, qty:1}]
})
}


function removeFromCart(id){
setCart(prev => prev.filter(i=>i.id !== id))
}


function clearCart(){ setCart([]) }


const filtered = useMemo(()=>{
let items = artworksData.slice()
if(search) items = items.filter(i=> (i.name+" "+i.artist).toLowerCase().includes(search.toLowerCase()))
if(category) items = items.filter(i=> i.category === category)
if(sort === 'price_asc') items.sort((a,b)=> a.price - b.price)
if(sort === 'price_desc') items.sort((a,b)=> b.price - a.price)
return items
},[search,category,sort])


const totalAmount = cart.reduce((s,i)=> s + i.price * i.qty, 0)
function handlePaymentSuccess(res){
// simple success flow: clear cart and show a toast-ish alert
clearCart()
alert('Payment succeeded! Reference: ' + res.id)
}


return (
<div className="app">
<div className="container">
<div className="header">
<div>
<div className="title">Online Art Gallery</div>
<div className="sub">Browse. Filter. Add to cart. Mock purchase.</div>
</div>
<div className="sub">{cart.length} items • ₹{totalAmount}</div>
</div>


<FilterBar
search={search} setSearch={setSearch}
category={category} setCategory={setCategory}
categories={categories}
sort={sort} setSort={setSort}
/>
<div className="layout">
<div>
<Gallery items={filtered} onAdd={addToCart} />
</div>
<div>
<Cart cart={cart} onRemove={removeFromCart} onCheckout={(amt)=>setCheckingOut(true)} />
</div>
</div>


<CheckoutModal open={checkingOut} onClose={()=>setCheckingOut(false)} amount={totalAmount} onSuccess={handlePaymentSuccess} />
</div>
</div>
)
}