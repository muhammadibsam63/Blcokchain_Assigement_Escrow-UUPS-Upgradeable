'use client';
import {useEffect,useState} from 'react'; import Link from 'next/link'; import {useParams} from 'next/navigation';
import {CheckCircle2,Package} from 'lucide-react'; import {formatPrice} from '@/types';
export default function Confirmation(){
 const {id}=useParams(); const [order,setOrder]=useState<any>(null); const [error,setError]=useState('');
 useEffect(()=>{fetch(`/api/orders/${id}`).then(async r=>{const d=await r.json();r.ok?setOrder(d.order):setError(d.error);});},[id]);
 if(error) return <div className="max-w-3xl mx-auto px-5 py-28 text-center"><h1 className="font-serif text-4xl">{error}</h1></div>;
 if(!order) return <div className="max-w-3xl mx-auto px-5 py-28 text-center text-[#A1A1AA]">Loading your order…</div>;
 return(<div className="max-w-3xl mx-auto px-5 py-20 text-center">
  <CheckCircle2 className="mx-auto text-[#D6AD55]" size={56}/>
  <h1 className="font-serif text-5xl mt-6">Merci, {order.customerName.split(' ')[0]}.</h1>
  <p className="text-[#A1A1AA] mt-4">Order <span className="text-[#D6AD55] font-semibold">{order.orderNumber}</span> is confirmed and being prepared. A confirmation has been sent to {order.email}.</p>
  <div className="bg-[#171717] border border-[#262626] p-7 mt-10 text-left">
   <h2 className="font-serif text-2xl flex items-center gap-2"><Package className="text-[#D6AD55]"/> Order details</h2>
   <ul className="mt-5 space-y-3 text-sm">{order.items.map((i:any,ix:number)=><li key={ix} className="flex justify-between"><span className="text-[#A1A1AA]">{i.name} × {i.quantity}</span><span>{formatPrice(i.price*i.quantity)}</span></li>)}</ul>
   <div className="border-t border-[#333] mt-5 pt-4 space-y-2 text-sm">
    <p className="flex justify-between"><span className="text-[#A1A1AA]">Status</span><span className="capitalize text-[#D6AD55]">{order.status}</span></p>
    <p className="flex justify-between"><span className="text-[#A1A1AA]">Payment</span><span className="capitalize">{order.paymentStatus} · {order.paymentMethod}</span></p>
    <p className="flex justify-between"><span className="text-[#A1A1AA]">Deliver to</span><span>{order.shippingAddress.line1}, {order.shippingAddress.city}, {order.shippingAddress.country}</span></p>
    <p className="flex justify-between text-lg font-semibold pt-2"><span>Total paid</span><span className="text-[#D6AD55]">{formatPrice(order.total)}</span></p>
   </div></div>
  <div className="flex gap-4 justify-center mt-10"><Link href="/dashboard" className="btn-gold">View my orders</Link><Link href="/products" className="btn-outline">Continue shopping</Link></div>
 </div>);
}
