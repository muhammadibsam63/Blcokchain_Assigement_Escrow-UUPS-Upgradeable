'use client';
import Link from 'next/link'; import Image from 'next/image';
import {Star,ShoppingBag,Heart} from 'lucide-react';
import {motion} from 'framer-motion';
import type {ProductDTO} from '@/types'; import {formatPrice} from '@/types';
import {useCart} from '@/context/CartContext'; import {useState} from 'react';
export default function ProductCard({p}:{p:ProductDTO}){
 const {add}=useCart(); const [added,setAdded]=useState(false); const [wished,setWished]=useState(false);
 const wish=async()=>{const r=await fetch('/api/wishlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({productId:p._id})});if(r.ok){const d=await r.json();setWished(d.added);}else window.location.href='/login';};
 return(<motion.article initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45}} className="group bg-[#171717] border border-[#262626] hover:border-[#D6AD55]/60 transition">
  <Link href={`/products/${p.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-[#111]">
   <Image src={p.images[0]} alt={p.name} fill sizes="(max-width:768px) 50vw,25vw" className="object-cover group-hover:scale-105 transition duration-700"/>
   {p.compareAtPrice&&<span className="absolute top-3 left-3 bg-[#D6AD55] text-black text-[10px] font-bold tracking-widest px-2 py-1">PRIVATE OFFER</span>}
   {p.stock<=0&&<span className="absolute inset-0 bg-black/60 grid place-items-center tracking-[.3em] text-sm">SOLD OUT</span>}
  </Link>
  <div className="p-5">
   <div className="flex justify-between text-[11px] tracking-[.2em] text-[#A1A1AA] uppercase"><span>{p.brand}</span><span className="flex items-center gap-1 text-[#D6AD55]"><Star size={12} fill="currentColor"/>{p.rating.toFixed(1)} ({p.reviewsCount})</span></div>
   <Link href={`/products/${p.slug}`}><h3 className="font-serif text-lg mt-2 hover:text-[#D6AD55] transition">{p.name}</h3></Link>
   <div className="flex items-center justify-between mt-3">
    <p className="text-[#D6AD55] font-semibold">{formatPrice(p.price)} {p.compareAtPrice&&<span className="text-[#A1A1AA] line-through text-sm font-normal ml-1">{formatPrice(p.compareAtPrice)}</span>}</p>
    <div className="flex gap-2">
     <button onClick={wish} aria-label="Wishlist" className="border border-[#333] p-2 hover:border-[#D6AD55]"><Heart size={16} className={wished?'text-[#D6AD55]':''} fill={wished?'currentColor':'none'}/></button>
     <button disabled={p.stock<=0} onClick={()=>{add(p);setAdded(true);setTimeout(()=>setAdded(false),1500);}} className="bg-[#D6AD55] text-black px-3 py-2 text-xs font-bold tracking-wider flex items-center gap-1 disabled:opacity-40"><ShoppingBag size={14}/>{added?'ADDED':'ADD'}</button>
    </div>
   </div>
  </div></motion.article>);
}
