'use client';
import {useEffect,useState} from 'react'; import Image from 'next/image';
import {Plus,Pencil,Trash2,X} from 'lucide-react';
import AdminNav from '@/components/AdminNav'; import {formatPrice} from '@/types'; import {CATEGORIES} from '@/lib/seed-data';
const empty={name:'',brand:'LUXORA',category:'Accessories',price:'',stock:'10',description:'',image:'',featured:false};
export default function AdminProducts(){
 const [products,setProducts]=useState<any[]>([]); const [form,setForm]=useState<any>(null); const [error,setError]=useState('');
 const load=()=>fetch('/api/products').then(r=>r.json()).then(d=>setProducts(d.products||[]));
 useEffect(()=>{load();},[]);
 const save=async(e:any)=>{e.preventDefault();setError('');
  const body={name:form.name,brand:form.brand,category:form.category,price:Number(form.price),stock:Number(form.stock),description:form.description,images:[form.image],featured:!!form.featured};
  const r=await fetch(form._id?`/api/products/${form._id}`:'/api/products',{method:form._id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const d=await r.json(); if(!r.ok){setError(d.error||'Save failed');return;} setForm(null); load();};
 const del=async(id:string,name:string)=>{if(!confirm(`Delete "${name}"?`))return;await fetch(`/api/products/${id}`,{method:'DELETE'});load();};
 const set=(k:string)=>(e:any)=>setForm({...form,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
 return(<div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Catalog</p><h1 className="font-serif text-5xl mt-3 mb-10">Products</h1>
  <AdminNav/>
  <button onClick={()=>setForm({...empty})} className="btn-gold mb-8"><Plus size={16}/> Add product</button>
  {form&&<form onSubmit={save} className="bg-[#171717] border border-[#D6AD55]/50 p-7 mb-10">
   <div className="flex justify-between items-center mb-5"><h2 className="font-serif text-2xl">{form._id?'Edit product':'New product'}</h2><button type="button" onClick={()=>setForm(null)}><X/></button></div>
   <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <input required className="input" placeholder="Name" value={form.name} onChange={set('name')}/>
    <input className="input" placeholder="Brand" value={form.brand} onChange={set('brand')}/>
    <select className="input" value={form.category} onChange={set('category')}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
    <input required type="number" min="1" className="input" placeholder="Price (USD)" value={form.price} onChange={set('price')}/>
    <input required type="number" min="0" className="input" placeholder="Stock" value={form.stock} onChange={set('stock')}/>
    <label className="flex items-center gap-2 text-sm text-[#A1A1AA]"><input type="checkbox" checked={!!form.featured} onChange={set('featured')} className="accent-[#D6AD55]"/> Featured on homepage</label>
    <input required type="url" className="input sm:col-span-2 lg:col-span-3" placeholder="Image URL (Unsplash or Cloudinary)" value={form.image} onChange={set('image')}/>
    <textarea required className="input sm:col-span-2 lg:col-span-3" rows={3} placeholder="Description" value={form.description} onChange={set('description')}/>
   </div>
   {error&&<p className="text-red-300 text-sm mt-4">{error}</p>}
   <button className="btn-gold mt-6">{form._id?'Save changes':'Create product'}</button>
  </form>}
  <div className="border border-[#262626] bg-[#171717] divide-y divide-[#262626]">{products.map(p=>(
   <div key={p._id} className="flex items-center gap-4 p-4">
    <div className="relative w-14 h-16 shrink-0"><Image src={p.images[0]} alt={p.name} fill sizes="56px" className="object-cover"/></div>
    <div className="flex-1 min-w-0"><p className="font-serif truncate">{p.name} {p.featured&&<span className="text-[#D6AD55] text-xs tracking-widest">· FEATURED</span>}</p>
    <p className="text-sm text-[#A1A1AA]">{p.category} · {p.brand} · stock {p.stock}</p></div>
    <p className="text-[#D6AD55] font-semibold">{formatPrice(p.price)}</p>
    <button aria-label="Edit" className="border border-[#333] p-2 hover:border-[#D6AD55]" onClick={()=>setForm({...p,image:p.images[0]})}><Pencil size={15}/></button>
    <button aria-label="Delete" className="border border-[#333] p-2 hover:border-red-500 hover:text-red-400" onClick={()=>del(p._id,p.name)}><Trash2 size={15}/></button>
   </div>))}</div>
 </div>);
}
