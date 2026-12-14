import Image from 'next/image'; import Link from 'next/link'; import {notFound} from 'next/navigation';
import {Star,ShieldCheck,Truck,RotateCcw} from 'lucide-react';
import {connectDB} from '@/lib/db'; import {Product} from '@/models/Product';
import {serializeProduct} from '@/lib/api'; import {formatPrice} from '@/types';
import ProductCard from '@/components/ProductCard'; import ProductActions from '@/components/ProductActions';
export const dynamic='force-dynamic';
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; await connectDB();
 const raw=await Product.findOne({slug}).lean<any>(); if(!raw) notFound();
 const p=serializeProduct(raw);
 const related=(await Product.find({category:p.category,_id:{$ne:p._id}}).limit(4).lean()).map(serializeProduct);
 return(<div className="max-w-7xl mx-auto px-5 py-12">
  <p className="text-sm text-[#A1A1AA]"><Link href="/products" className="hover:text-[#D6AD55]">Collection</Link> / <Link href={`/products?category=${p.category}`} className="hover:text-[#D6AD55]">{p.category}</Link> / <span className="text-[#F5F5F5]">{p.name}</span></p>
  <div className="grid md:grid-cols-2 gap-12 mt-8">
   <div className="relative aspect-[4/5] bg-[#171717] border border-[#262626]"><Image src={p.images[0]} alt={p.name} fill priority sizes="(max-width:768px) 100vw,50vw" className="object-cover"/></div>
   <div>
    <p className="eyebrow">{p.brand} · {p.category}</p>
    <h1 className="font-serif text-4xl md:text-5xl mt-3 leading-tight">{p.name}</h1>
    <p className="flex items-center gap-2 mt-4 text-sm text-[#A1A1AA]"><span className="flex text-[#D6AD55]">{Array.from({length:5}).map((_,i)=><Star key={i} size={15} fill={i<Math.round(p.rating)?'currentColor':'none'}/>)}</span>{p.rating.toFixed(1)} · {p.reviewsCount} client reviews</p>
    <p className="text-3xl text-[#D6AD55] font-semibold mt-6">{formatPrice(p.price)} {p.compareAtPrice&&<span className="text-lg text-[#A1A1AA] line-through font-normal">{formatPrice(p.compareAtPrice)}</span>}</p>
    <p className={`mt-3 text-sm ${p.stock>0?'text-emerald-400':'text-red-400'}`}>{p.stock>10?'In stock — ships within 24 hours':p.stock>0?`Only ${p.stock} remaining`:'Sold out'}</p>
    <p className="text-[#A1A1AA] leading-relaxed mt-6">{p.description}</p>
    <ProductActions p={p}/>
    <div className="grid grid-cols-3 gap-3 mt-10 text-xs text-[#A1A1AA]">
     <span className="border border-[#262626] bg-[#171717] p-4 flex flex-col gap-2"><ShieldCheck className="text-[#D6AD55]" size={18}/>Authenticity guaranteed</span>
     <span className="border border-[#262626] bg-[#171717] p-4 flex flex-col gap-2"><Truck className="text-[#D6AD55]" size={18}/>Insured delivery, free over $500</span>
     <span className="border border-[#262626] bg-[#171717] p-4 flex flex-col gap-2"><RotateCcw className="text-[#D6AD55]" size={18}/>30-day returns</span>
    </div>
   </div>
  </div>
  {related.length>0&&<section className="mt-24"><p className="eyebrow">Complete the look</p><h2 className="font-serif text-3xl mt-3 mb-8">You may also like</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{related.map((r:any)=><ProductCard key={r._id} p={r}/>)}</div></section>}
 </div>);
}
