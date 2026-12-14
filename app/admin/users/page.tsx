'use client';
import {useEffect,useState} from 'react';
import AdminNav from '@/components/AdminNav';
export default function AdminUsers(){
 const [users,setUsers]=useState<any[]>([]);
 useEffect(()=>{fetch('/api/admin/stats').then(r=>r.json()).then(d=>setUsers(d.users||[]));},[]);
 return(<div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Private Clients</p><h1 className="font-serif text-5xl mt-3 mb-10">Customers</h1>
  <AdminNav/>
  <div className="border border-[#262626] bg-[#171717] divide-y divide-[#262626]">{users.map(u=>(
   <div key={u._id} className="p-5 flex flex-wrap justify-between gap-3"><div><p className="font-serif text-lg">{u.name}</p><p className="text-sm text-[#A1A1AA]">{u.email}</p></div>
   <div className="text-right"><span className={`text-[11px] tracking-widest uppercase border px-2 py-1 ${u.role==='admin'?'text-[#D6AD55] border-[#5a4a22]':'text-[#A1A1AA] border-[#333]'}`}>{u.role}</span>
   <p className="text-sm text-[#A1A1AA] mt-2">Joined {new Date(u.createdAt).toLocaleDateString()}</p></div></div>))}</div>
 </div>);
}
