'use client';
import {useEffect,useState} from 'react'; import Link from 'next/link'; import {useRouter} from 'next/navigation';
import {Package,Heart,User,MapPin,LogOut,LayoutDashboard} from 'lucide-react';
import {formatPrice} from '@/types'; import StatusBadge from '@/components/StatusBadge'; import ProductCard from '@/components/ProductCard';
export default function Dashboard(){
 const [user,setUser]=useState<any>(null); const [orders,setOrders]=useState<any[]>([]); const [wishlist,setWishlist]=useState<any[]>([]); const router=useRouter();
 useEffect(()=>{fetch('/api/auth/me').then(r=>r.json()).then(d=>setUser(d.user));
  fetch('/api/orders?mine=1').then(r=>r.json()).then(d=>setOrders(d.orders||[]));
  fetch('/api/wishlist').then(r=>r.json()).then(d=>setWishlist(d.products||[]));},[]);
 const logout=async()=>{await fetch('/api/auth/logout',{method:'POST'});router.push('/');router.refresh();};
 if(!user) return <div className="max-w-7xl mx-auto px-5 py-24 text-[#A1A1AA]">Loading your dashboard…</div>;
 const spent=orders.filter(o=>o.paymentStatus==='paid').reduce((s,o)=>s+o.total,0);
 return(<div className="max-w-7xl mx-auto px-5 py-14">
  <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Private Client</p><h1 className="font-serif text-5xl mt-3">Bonjour, {user.name.split(' ')[0]}</h1></div>
  <div className="flex gap-3">{user.role==='admin'&&<Link href="/admin" className="btn-gold"><LayoutDashboard size={15}/> Admin</Link>}<button onClick={logout} className="btn-outline"><LogOut size={15}/> Sign out</button></div></div>
  <div className="grid sm:grid-cols-3 gap-5 mt-12">
   <div className="bg-[#171717] border border-[#262626] p-6"><Package className="text-[#D6AD55]"/><p className="font-serif text-3xl mt-3">{orders.length}</p><p className="text-[#A1A1AA] text-sm">Orders placed</p></div>
   <div className="bg-[#171717] border border-[#262626] p-6"><Heart className="text-[#D6AD55]"/><p className="font-serif text-3xl mt-3">{wishlist.length}</p><p className="text-[#A1A1AA] text-sm">Wishlist pieces</p></div>
   <div className="bg-[#171717] border border-[#262626] p-6"><User className="text-[#D6AD55]"/><p className="font-serif text-3xl mt-3">{formatPrice(spent)}</p><p className="text-[#A1A1AA] text-sm">Lifetime with the house</p></div>
  </div>
  <section className="mt-14"><h2 className="font-serif text-3xl mb-6">Order history</h2>
   {orders.length===0?<div className="border border-[#262626] bg-[#171717] p-10 text-center text-[#A1A1AA]">No orders yet. <Link href="/products" className="text-[#D6AD55]">Browse the collection</Link></div>
   :<div className="border border-[#262626] divide-y divide-[#262626] bg-[#171717]">{orders.map(o=>(
    <Link key={o._id} href={`/order-confirmation/${o._id}`} className="flex flex-wrap items-center justify-between gap-3 p-5 hover:bg-[#1d1d1d]">
     <div><p className="font-semibold text-[#D6AD55]">{o.orderNumber}</p><p className="text-sm text-[#A1A1AA]">{new Date(o.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})} · {o.items.map((i:any)=>i.name).join(', ')}</p></div>
     <div className="flex items-center gap-4"><StatusBadge status={o.status}/><span className="font-semibold">{formatPrice(o.total)}</span></div>
    </Link>))}</div>}
  </section>
  <section className="mt-14"><h2 className="font-serif text-3xl mb-6">Wishlist</h2>
   {wishlist.length===0?<p className="text-[#A1A1AA]">Tap the heart on any piece to keep it here.</p>
   :<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{wishlist.map(p=><ProductCard key={p._id} p={p}/>)}</div>}
  </section>
  <section className="mt-14 grid md:grid-cols-2 gap-5">
   <div className="bg-[#171717] border border-[#262626] p-7"><h3 className="font-serif text-2xl flex gap-2 items-center"><User className="text-[#D6AD55]"/> Profile</h3><p className="mt-4">{user.name}</p><p className="text-[#A1A1AA]">{user.email}</p><p className="text-[#A1A1AA] capitalize">Role: {user.role}</p></div>
   <div className="bg-[#171717] border border-[#262626] p-7"><h3 className="font-serif text-2xl flex gap-2 items-center"><MapPin className="text-[#D6AD55]"/> Saved addresses</h3>
   {user.addresses?.length?user.addresses.map((a:any,i:number)=><p key={i} className="mt-4 text-[#A1A1AA]"><span className="text-[#F5F5F5]">{a.label}:</span> {a.line1}, {a.city}, {a.country}</p>):<p className="mt-4 text-[#A1A1AA]">No saved address yet — it will be captured at checkout.</p>}</div>
  </section>
 </div>);
}
