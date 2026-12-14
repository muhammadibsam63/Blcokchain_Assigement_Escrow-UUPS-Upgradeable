'use client';
import {Suspense,useEffect,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {Search,SlidersHorizontal} from 'lucide-react';
import ProductCard from '@/components/ProductCard'; import type {ProductDTO} from '@/types';
import {CATEGORIES} from '@/lib/seed-data';
function Listing(){
 const params=useSearchParams();
 const [products,setProducts]=useState<ProductDTO[]>([]); const [loading,setLoading]=useState(true);
 const [search,setSearch]=useState(''); const [category,setCategory]=useState(params.get('category')||'All');
 const [sort,setSort]=useState('newest'); const [maxPrice,setMaxPrice]=useState(2000);
 useEffect(()=>{setCategory(params.get('category')||'All');},[params]);
 useEffect(()=>{setLoading(true);const t=setTimeout(()=>{
   const q=new URLSearchParams({category,sort,maxPrice:String(maxPrice)}); if(search)q.set('search',search);
   fetch(`/api/products?${q}`).then(r=>r.json()).then(d=>{setProducts(d.products||[]);setLoading(false);});
 },250);return()=>clearTimeout(t);},[search,category,sort,maxPrice]);
 return(<div className="max-w-7xl mx-auto px-5 py-14">
  <p className="eyebrow">The Collection</p><h1 className="font-serif text-5xl mt-3">{category==='All'?'All pieces':category}</h1>
  <div className="flex flex-col lg:flex-row gap-8 mt-12">
   <aside className="lg:w-60 shrink-0 space-y-8">
    <div><p className="eyebrow mb-3 flex items-center gap-2"><Search size={13}/> Search</p><input className="input" placeholder="Watch, tote, parfum…" value={search} onChange={e=>setSearch(e.target.value)}/></div>
    <div><p className="eyebrow mb-3">Category</p><div className="flex lg:flex-col flex-wrap gap-2">{['All',...CATEGORIES].map(c=><button key={c} onClick={()=>setCategory(c)} className={`text-left px-3 py-2 text-sm border ${category===c?'border-[#D6AD55] text-[#D6AD55]':'border-[#262626] text-[#A1A1AA] hover:border-[#555]'}`}>{c}</button>)}</div></div>
    <div><p className="eyebrow mb-3">Max price · ${maxPrice}</p><input type="range" min={100} max={2000} step={50} value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} className="w-full accent-[#D6AD55]"/></div>
    <div><p className="eyebrow mb-3 flex items-center gap-2"><SlidersHorizontal size={13}/> Sort</p>
     <select className="input" value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Top rated</option></select></div>
   </aside>
   <div className="flex-1">
    <p className="text-sm text-[#A1A1AA] mb-5">{loading?'Loading…':`${products.length} piece${products.length===1?'':'s'}`}</p>
    {!loading&&products.length===0?<div className="border border-[#262626] bg-[#171717] p-14 text-center"><p className="font-serif text-2xl">Nothing matches — yet.</p><p className="text-[#A1A1AA] mt-2">Try widening your price range or clearing the search.</p></div>
    :<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">{products.map(p=><ProductCard key={p._id} p={p}/>)}</div>}
   </div>
  </div></div>);
}
export default function ProductsPage(){return <Suspense fallback={<div className="max-w-7xl mx-auto px-5 py-20 text-[#A1A1AA]">Loading collection…</div>}><Listing/></Suspense>;}
