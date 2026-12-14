'use client';
import {useEffect,useState} from 'react'; import Link from 'next/link';
import {DollarSign,ShoppingBag,Package,Users,AlertTriangle} from 'lucide-react';
import AdminNav from '@/components/AdminNav'; import StatusBadge from '@/components/StatusBadge'; import {formatPrice} from '@/types';
export default function AdminPage(){
 const [d,setD]=useState<any>(null);
 useEffect(()=>{fetch('/api/admin/stats').then(r=>r.json()).then(setD);},[]);
 if(!d?.stats) return <div className="max-w-7xl mx-auto px-5 py-24 text-[#A1A1AA]">Loading analytics from the database…</div>;
 const s=d.stats;
 const cards=[[DollarSign,'Revenue (paid orders)',formatPrice(s.revenue)],[ShoppingBag,'Total orders',s.orderCount],[Package,'Products in catalog',s.productCount],[Users,'Registered users',s.userCount]] as const;
 return(<div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">House Administration</p><h1 className="font-serif text-5xl mt-3 mb-10">Admin dashboard</h1>
  <AdminNav/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{cards.map(([Icon,label,value])=>(
   <div key={label} className="bg-[#171717] border border-[#262626] p-6"><Icon className="text-[#D6AD55]"/><p className="font-serif text-3xl mt-3">{value}</p><p className="text-[#A1A1AA] text-sm">{label}</p></div>))}</div>
  <div className="grid lg:grid-cols-3 gap-5 mt-5">
   <div className="bg-[#171717] border border-[#262626] p-6"><h2 className="font-serif text-xl mb-4">Orders by status</h2>
    {Object.entries(s.byStatus).map(([k,v]:any)=><div key={k} className="flex justify-between py-2 border-b border-[#262626] last:border-0"><StatusBadge status={k}/><span className="font-semibold">{v}</span></div>)}
    <p className="text-sm text-[#A1A1AA] mt-4">Average order value: <span className="text-[#D6AD55]">{formatPrice(s.avgOrderValue)}</span></p></div>
   <div className="bg-[#171717] border border-[#262626] p-6 lg:col-span-2"><h2 className="font-serif text-xl mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-[#D6AD55]"/> Low stock (≤10)</h2>
    {d.lowStock.length===0?<p className="text-[#A1A1AA]">All pieces well stocked.</p>:d.lowStock.map((p:any)=><div key={p._id} className="flex justify-between py-2 border-b border-[#262626] last:border-0 text-sm"><span>{p.name}</span><span className={p.stock<=3?'text-red-300':'text-amber-300'}>{p.stock} left</span></div>)}
    <Link href="/admin/products" className="text-[#D6AD55] text-sm mt-4 inline-block">Manage inventory →</Link></div>
  </div>
  <section className="mt-10"><h2 className="font-serif text-3xl mb-6">Recent orders</h2>
   <div className="border border-[#262626] bg-[#171717] divide-y divide-[#262626]">{d.recentOrders.map((o:any)=>(
    <div key={o._id} className="flex flex-wrap justify-between gap-3 p-5"><div><p className="text-[#D6AD55] font-semibold">{o.orderNumber}</p><p className="text-sm text-[#A1A1AA]">{o.customerName} · {o.email} · {new Date(o.createdAt).toLocaleDateString()}</p></div>
    <div className="flex items-center gap-4"><StatusBadge status={o.status}/><span className="font-semibold">{formatPrice(o.total)}</span></div></div>))}</div>
   <Link href="/admin/orders" className="btn-outline mt-6">Manage all orders</Link></section>
 </div>);
}
