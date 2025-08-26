import React from 'react'


export default function ArtworkCard({art, onAdd}){
return (
<div className="card">
<img src={art.image} alt={art.name} loading="lazy" />
<div className="meta">
<div className="name">{art.name}</div>
<div className="artist">{art.artist} • {art.category}</div>
<div className="price">₹{art.price}</div>
<div style={{marginTop:8}}>
<button className="input" onClick={()=>onAdd(art)} style={{width:'100%'}}>Add to cart</button>
</div>
</div>
</div>
)
}