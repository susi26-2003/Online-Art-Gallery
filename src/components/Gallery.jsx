import React from 'react'
import ArtworkCard from './ArtworkCard'


export default function Gallery({items,onAdd}){
if(items.length === 0) return <div className="empty">No artworks found for your query.</div>
return (
<div className="gallery">
{items.map(a=> <ArtworkCard key={a.id} art={a} onAdd={onAdd} />)}
</div>
)
}