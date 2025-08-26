import React from 'react'


export default function FilterBar({search, setSearch, category, setCategory, categories, sort, setSort}){
return (
<div className="filterBar">
<input className="input" placeholder="Search artworks or artist" value={search} onChange={e=>setSearch(e.target.value)} />
<select className="select" value={category} onChange={e=>setCategory(e.target.value)}>
<option value="">All</option>
{categories.map(c=> <option key={c} value={c}>{c}</option>)}
</select>
<select className="select" value={sort} onChange={e=>setSort(e.target.value)}>
<option value="new">Recommended</option>
<option value="price_asc">Price: Low to High</option>
<option value="price_desc">Price: High to Low</option>
</select>
</div>
)
}