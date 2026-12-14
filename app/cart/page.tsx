'use client';
import Link from 'next/link'; import Image from 'next/image';
import {Minus,Plus,Trash2,ArrowRight,ShoppingBag} from 'lucide-react';
import {useCart} from '@/context/CartContext'; import {formatPrice} from '@/types';
export default function CartPage(){
 const {items,setQty,remove,subtotal}=useCart();
 const shipping=subtotal>500||subtotal===0?0:25; const tax=Math.round(subtotal*0.05);
 if(items.length===0) return(<div className="max-w-3xl mx-auto px-5 py-28 text-center"><ShoppingBag className="mx-auto text-[#D6AD55]" size={44}/><h1 className="font-serif text-4xl mt-6">Your bag is empty</h1><p className="text-[#A1A1AA] mt-3">Beautiful things are waiting.</p><Link href="/products" className="btn-gold mt-8">Shop the collection</Link></div>);
 return(<div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Your Bag</p><h1 className="font-serif text-5xl mt-3">Shopping bag</h1>
  <div className="grid lg:grid-cols-3 gap-10 mt-12">
   <div className="lg:col-span-2 space-y-4">{items.map(i=>(
    <div key={i.productId} className="flex gap-5 bg-[#171717] border border-[#262626] p-4">
     <Link href={`/products/${i.slug}`} className="relative w-24 h-28 shrink-0"><Image src={i.image} alt={i.name} fill sizes="96px" className="object-cover"/></Link>
     <div className="flex-1"><Link href={`/products/${i.slug}`} className="font-serif text-lg hover:text-[#D6AD55]">{i.name}</Link>
      <p className="text-[#D6AD55] mt-1">{formatPrice(i.price)}</p>
      <div className="flex items-center gap-4 mt-4"><div className="flex items-center border border-[#333]"><button className="p-2" onClick={()=>setQty(i.productId,i.quantity-1)}><Minus size={14}/></button><span className="w-7 text-center text-sm">{i.quantity}</span><button className="p-2" onClick={()=>setQty(i.productId,i.quantity+1)}><Plus size={14}/></button></div>
      <button onClick={()=>remove(i.productId)} className="text-[#A1A1AA] hover:text-red-400 flex items-center gap-1 text-sm"><Trash2 size={15}/> Remove</button></div></div>
     <p className="font-semibold">{formatPrice(i.price*i.quantity)}</p>
    </div>))}</div>
   <aside className="bg-[#171717] border border-[#262626] p-7 h-fit">
    <h2 className="font-serif text-2xl">Order summary</h2>
    <dl className="space-y-3 mt-6 text-sm"><div className="flex justify-between"><dt className="text-[#A1A1AA]">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
    <div className="flex justify-between"><dt className="text-[#A1A1AA]">Insured shipping</dt><dd>{shipping===0?'Complimentary':formatPrice(shipping)}</dd></div>
    <div className="flex justify-between"><dt className="text-[#A1A1AA]">Tax (5%)</dt><dd>{formatPrice(tax)}</dd></div>
    <div className="border-t border-[#333] pt-4 flex justify-between text-lg font-semibold"><dt>Total</dt><dd className="text-[#D6AD55]">{formatPrice(subtotal+shipping+tax)}</dd></div></dl>
    {shipping>0&&<p className="text-xs text-[#A1A1AA] mt-4">Add {formatPrice(501-subtotal)} more for complimentary shipping.</p>}
    <Link href="/checkout" className="btn-gold w-full justify-center mt-7">Proceed to checkout <ArrowRight size={16}/></Link>
    <Link href="/products" className="btn-outline w-full justify-center mt-3">Continue shopping</Link>
   </aside>
  </div></div>);
}
