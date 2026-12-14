'use client';
import {useEffect,useState} from 'react'; import {useRouter} from 'next/navigation'; import Link from 'next/link';
import {Lock,CreditCard} from 'lucide-react';
import {useCart} from '@/context/CartContext'; import {formatPrice} from '@/types';
export default function CheckoutPage(){
 const {items,subtotal,clear}=useCart(); const router=useRouter();
 const [f,setF]=useState({customerName:'',email:'',line1:'',city:'',country:'Pakistan',postalCode:'',cardNumber:'4242 4242 4242 4242',cardExpiry:'12/28',cardCvc:'123'});
 const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
 useEffect(()=>{fetch('/api/auth/me').then(r=>r.ok?r.json():null).then(d=>{if(d?.user)setF(p=>({...p,customerName:d.user.name,email:d.user.email,line1:d.user.addresses?.[0]?.line1||'',city:d.user.addresses?.[0]?.city||'',country:d.user.addresses?.[0]?.country||p.country}));});},[]);
 const shipping=subtotal>500?0:25; const tax=Math.round(subtotal*0.05); const total=subtotal+shipping+tax;
 const set=(k:string)=>(e:any)=>setF({...f,[k]:e.target.value});
 const submit=async(e:any)=>{e.preventDefault();setBusy(true);setError('');
  const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({customerName:f.customerName,email:f.email,items:items.map(i=>({productId:i.productId,quantity:i.quantity})),shippingAddress:{line1:f.line1,city:f.city,country:f.country,postalCode:f.postalCode},cardNumber:f.cardNumber,cardExpiry:f.cardExpiry,cardCvc:f.cardCvc})});
  const d=await r.json(); setBusy(false);
  if(!r.ok){setError(d.error||'Checkout failed');return;}
  clear(); router.push(`/order-confirmation/${d.order._id}`);
 };
 if(items.length===0) return(<div className="max-w-3xl mx-auto px-5 py-28 text-center"><h1 className="font-serif text-4xl">Nothing to check out</h1><Link href="/products" className="btn-gold mt-8">Shop the collection</Link></div>);
 return(<div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Secure Checkout</p><h1 className="font-serif text-5xl mt-3">Checkout</h1>
  <form onSubmit={submit} className="grid lg:grid-cols-3 gap-10 mt-12">
   <div className="lg:col-span-2 space-y-8">
    <section className="bg-[#171717] border border-[#262626] p-7"><h2 className="font-serif text-2xl mb-5">Contact & delivery</h2>
     <div className="grid sm:grid-cols-2 gap-4">
      <input required className="input" placeholder="Full name" value={f.customerName} onChange={set('customerName')}/>
      <input required type="email" className="input" placeholder="Email" value={f.email} onChange={set('email')}/>
      <input required className="input sm:col-span-2" placeholder="Street address" value={f.line1} onChange={set('line1')}/>
      <input required className="input" placeholder="City" value={f.city} onChange={set('city')}/>
      <input required className="input" placeholder="Country" value={f.country} onChange={set('country')}/>
      <input className="input" placeholder="Postal code (optional)" value={f.postalCode} onChange={set('postalCode')}/>
     </div></section>
    <section className="bg-[#171717] border border-[#262626] p-7"><h2 className="font-serif text-2xl mb-2 flex items-center gap-2"><CreditCard className="text-[#D6AD55]"/> Payment</h2>
     <p className="text-sm text-[#A1A1AA] mb-5">Sandbox gateway — use test card <span className="text-[#D6AD55]">4242 4242 4242 4242</span>, any future expiry and CVC. No real charge is made.</p>
     <div className="grid sm:grid-cols-3 gap-4">
      <input required className="input sm:col-span-3" placeholder="Card number" value={f.cardNumber} onChange={set('cardNumber')}/>
      <input required className="input" placeholder="MM/YY" value={f.cardExpiry} onChange={set('cardExpiry')}/>
      <input required className="input" placeholder="CVC" value={f.cardCvc} onChange={set('cardCvc')}/>
     </div></section>
    {error&&<p className="border border-red-900 bg-red-950/40 text-red-300 p-4 text-sm">{error}</p>}
   </div>
   <aside className="bg-[#171717] border border-[#262626] p-7 h-fit"><h2 className="font-serif text-2xl">Summary</h2>
    <ul className="mt-5 space-y-3 text-sm">{items.map(i=><li key={i.productId} className="flex justify-between gap-3"><span className="text-[#A1A1AA]">{i.name} × {i.quantity}</span><span>{formatPrice(i.price*i.quantity)}</span></li>)}</ul>
    <dl className="space-y-3 mt-6 pt-5 border-t border-[#333] text-sm">
     <div className="flex justify-between"><dt className="text-[#A1A1AA]">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
     <div className="flex justify-between"><dt className="text-[#A1A1AA]">Shipping</dt><dd>{shipping===0?'Complimentary':formatPrice(shipping)}</dd></div>
     <div className="flex justify-between"><dt className="text-[#A1A1AA]">Tax (5%)</dt><dd>{formatPrice(tax)}</dd></div>
     <div className="flex justify-between text-lg font-semibold pt-2"><dt>Total</dt><dd className="text-[#D6AD55]">{formatPrice(total)}</dd></div></dl>
    <button disabled={busy} className="btn-gold w-full justify-center mt-7"><Lock size={15}/> {busy?'Processing…':`Pay ${formatPrice(total)}`}</button>
   </aside>
  </form></div>);
}
