'use client';
import {createContext,useContext,useEffect,useState,ReactNode} from 'react';
import type {CartItem,ProductDTO} from '@/types';
interface CartCtx{items:CartItem[];add:(p:ProductDTO,qty?:number)=>void;remove:(id:string)=>void;setQty:(id:string,qty:number)=>void;clear:()=>void;count:number;subtotal:number}
const Ctx=createContext<CartCtx>(null as any);
export const useCart=()=>useContext(Ctx);
export function CartProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem('luxora_cart')||'[]'));}catch{}},[]);
 useEffect(()=>{localStorage.setItem('luxora_cart',JSON.stringify(items));},[items]);
 const add=(p:ProductDTO,qty=1)=>setItems(prev=>{const ex=prev.find(i=>i.productId===p._id);if(ex)return prev.map(i=>i.productId===p._id?{...i,quantity:Math.min(i.quantity+qty,p.stock)}:i);return[...prev,{productId:p._id,name:p.name,slug:p.slug,price:p.price,image:p.images[0],quantity:qty,stock:p.stock}];});
 const remove=(id:string)=>setItems(p=>p.filter(i=>i.productId!==id));
 const setQty=(id:string,qty:number)=>setItems(p=>qty<=0?p.filter(i=>i.productId!==id):p.map(i=>i.productId===id?{...i,quantity:Math.min(qty,i.stock)}:i));
 return <Ctx.Provider value={{items,add,remove,setQty,clear:()=>setItems([]),count:items.reduce((s,i)=>s+i.quantity,0),subtotal:items.reduce((s,i)=>s+i.price*i.quantity,0)}}>{children}</Ctx.Provider>;
}
