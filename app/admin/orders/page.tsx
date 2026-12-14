'use client';
import {useEffect,useState} from 'react';
import AdminNav from '@/components/AdminNav'; import StatusBadge from '@/components/StatusBadge'; import {formatPrice} from '@/types';
const STATUSES=['pending','processing','shipped','delivered','cancelled'];
export default function AdminOrders(){
 const [orders,setOrders]=useState<any[]>([]);
 const load=()=>fetch('/api/orders').then(r=>r.json()).then(d=>setOrders(d.orders||[]));
 useEffect(()=>{load();},[]);
 const update=async(id:string,status:string)=>{await fetch(`/api/orders/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});load();};
 return(<div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Fulfilment</p><h1 className="font-serif text-5xl mt-3 mb-10">Orders</h1>
  <AdminNav/>
  <div className="border border-[#262626] bg-[#171717] divide-y divide-[#262626]">{orders.map(o=>(
   <div key={o._id} className="p-5 flex flex-wrap items-center gap-4 justify-between">
    <div className="min-w-[240px]"><p className="text-[#D6AD55] font-semibold">{o.orderNumber} <span className="text-[#A1A1AA] font-normal text-sm">· {new Date(o.createdAt).toLocaleDateString()}</span></p>
    <p className="text-sm text-[#A1A1AA]">{o.customerName} · {o.email}</p>
    <p className="text-sm text-[#A1A1AA]">{o.items.map((i:any)=>`${i.name} ×${i.quantity}`).join(', ')}</p></div>
    <div className="flex items-center gap-3"><StatusBadge status={o.paymentStatus}/><span className="font-semibold">{formatPrice(o.total)}</span>
    <select className="input !w-auto capitalize" value={o.status} onChange={e=>update(o._id,e.target.value)}>{STATUSES.map(s=><option key={s} value={s}>{s}</option>)}</select></div>
   </div>))}</div>
  {orders.length===0&&<p className="text-[#A1A1AA]">No orders yet.</p>}
 </div>);
}
