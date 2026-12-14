'use client';
import {useState} from 'react'; import {Minus,Plus,ShoppingBag,Heart,Check} from 'lucide-react';
import {useCart} from '@/context/CartContext'; import {useRouter} from 'next/navigation';
import type {ProductDTO} from '@/types';
export default function ProductActions({p}:{p:ProductDTO}){
 const {add}=useCart(); const router=useRouter(); const [qty,setQty]=useState(1); const [added,setAdded]=useState(false);
 const wish=async()=>{const r=await fetch('/api/wishlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({productId:p._id})});if(!r.ok)router.push('/login');};
 return(<div>
  <div className="flex items-center gap-4 mt-8">
   <div className="flex items-center border border-[#333]"><button className="p-3" onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={15}/></button><span className="w-8 text-center">{qty}</span><button className="p-3" onClick={()=>setQty(Math.min(p.stock,qty+1))}><Plus size={15}/></button></div>
   <button disabled={p.stock<=0} onClick={()=>{add(p,qty);setAdded(true);setTimeout(()=>setAdded(false),1600);}} className="btn-gold flex-1 justify-center">{added?<><Check size={16}/> Added to bag</>:<><ShoppingBag size={16}/> Add to bag</>}</button>
   <button onClick={wish} aria-label="Wishlist" className="border border-[#333] p-3.5 hover:border-[#D6AD55]"><Heart size={18}/></button>
  </div>
  <button disabled={p.stock<=0} onClick={()=>{add(p,qty);router.push('/checkout');}} className="btn-outline w-full justify-center mt-3">Buy it now</button>
 </div>);
}
