'use client';
import Link from 'next/link'; import {useEffect,useState} from 'react';
import {ShoppingBag,User,Search,Menu,X,LayoutDashboard} from 'lucide-react';
import {useCart} from '@/context/CartContext'; import {useRouter} from 'next/navigation';
export default function Navbar(){
 const {count}=useCart(); const [user,setUser]=useState<any>(null); const [open,setOpen]=useState(false); const router=useRouter();
 useEffect(()=>{fetch('/api/auth/me').then(r=>r.ok?r.json():null).then(d=>setUser(d?.user||null)).catch(()=>{});},[]);
 const links=[['Shop','/products'],['Watches','/products?category=Watches'],['Bags','/products?category=Bags'],['Fragrance','/products?category=Fragrance'],['Jewelry','/products?category=Jewelry']];
 return(<header className="sticky top-0 z-50 bg-[#080808]/95 backdrop-blur border-b border-[#262626]">
  <div className="bg-[#D6AD55] text-black text-center text-[11px] tracking-[.25em] uppercase py-2 font-semibold">Complimentary shipping on orders over $500</div>
  <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-6">
   <button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X size={22}/>:<Menu size={22}/>}</button>
   <nav className="hidden lg:flex gap-7 text-sm text-[#A1A1AA]">{links.map(([l,h])=><Link key={l} href={h} className="hover:text-[#D6AD55] transition">{l}</Link>)}</nav>
   <Link href="/" className="font-serif text-2xl tracking-[.35em] text-[#F5F5F5]">LUX<span className="text-[#D6AD55]">O</span>RA</Link>
   <div className="flex items-center gap-5">
    <Link href="/products" aria-label="Search"><Search size={20} className="hover:text-[#D6AD55]"/></Link>
    {user?.role==='admin'&&<Link href="/admin" aria-label="Admin"><LayoutDashboard size={20} className="text-[#D6AD55]"/></Link>}
    <Link href={user?'/dashboard':'/login'} aria-label="Account"><User size={20} className="hover:text-[#D6AD55]"/></Link>
    <Link href="/cart" className="relative" aria-label="Cart"><ShoppingBag size={20} className="hover:text-[#D6AD55]"/>{count>0&&<span className="absolute -top-2 -right-2 bg-[#D6AD55] text-black text-[10px] font-bold w-4 h-4 rounded-full grid place-items-center">{count}</span>}</Link>
   </div>
  </div>
  {open&&<nav className="lg:hidden border-t border-[#262626] px-5 py-4 flex flex-col gap-3 text-[#A1A1AA]">{links.map(([l,h])=><Link key={l} href={h} onClick={()=>setOpen(false)}>{l}</Link>)}</nav>}
 </header>);
}
